/**
 * Felix visual testing extension
 *
 * Capture and compare screenshots of URLs or local files. Useful for checking
 * live previews, component frames, and deployed sites.
 *
 * Tools:
 *   visual_check - Capture a screenshot and optionally compare it to a baseline.
 *
 * Commands:
 *   /visual-check <url-or-path> [compare-url-or-path]
 */

import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, extname, isAbsolute, resolve } from "node:path";
import type { ExtensionAPI, ExtensionCommandContext } from "@earendil-works/pi-coding-agent";

interface VisualCheckArgs {
	target: string;
	viewport?: { width?: number; height?: number };
	compare?: string;
	threshold?: number;
	outDir?: string;
}

interface VisualCheckResult {
	screenshot: string;
	baseline?: string;
	diff?: {
		score: number;
		pixels: number;
		diffPath: string;
	};
}

const DEFAULT_VIEWPORT = { width: 1280, height: 800 };
const DEFAULT_THRESHOLD = 0.01;

async function resolvePath(input: string, cwd: string): Promise<string> {
	if (/^https?:\/\//.test(input)) return input;
	if (input.startsWith("file://")) return input;
	if (isAbsolute(input)) return `file://${input}`;
	return `file://${resolve(cwd, input)}`;
}

async function ensurePuppeteer(): Promise<typeof import("puppeteer-core") | undefined> {
	try {
		return await import("puppeteer-core");
	} catch {
		return undefined;
	}
}

async function pixelmatchAvailable(): Promise<typeof import("pixelmatch") | undefined> {
	try {
		return await import("pixelmatch");
	} catch {
		return undefined;
	}
}

async function capture(
	puppeteer: typeof import("puppeteer-core"),
	target: string,
	viewport: { width: number; height: number },
	outPath: string,
): Promise<void> {
	const executablePath =
		process.env.CHROME_EXECUTABLE ||
		"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
	if (!existsSync(executablePath)) {
		throw new Error(
			`Chrome not found at ${executablePath}. Set CHROME_EXECUTABLE to the correct path.`,
		);
	}

	const browser = await puppeteer.launch({ executablePath, headless: true });
	try {
		const page = await browser.newPage();
		await page.setViewport(viewport);
		await page.goto(target, { waitUntil: "networkidle2", timeout: 30000 });
		// Give animations a moment to settle.
		await new Promise((r) => setTimeout(r, 500));
		await page.screenshot({ path: outPath, fullPage: false });
	} finally {
		await browser.close();
	}
}

async function compareImages(aPath: string, bPath: string, diffPath: string, threshold: number) {
	const jimpModule = await import("jimp").catch(() => undefined);
	const pixelmatch = await pixelmatchAvailable();
	if (!jimpModule || !pixelmatch) {
		return { score: -1, pixels: -1, diffPath: "" };
	}

	const a = await jimpModule.read(aPath);
	const b = await jimpModule.read(bPath);
	const width = Math.max(a.bitmap.width, b.bitmap.width);
	const height = Math.max(a.bitmap.height, b.bitmap.height);

	if (a.bitmap.width !== width || a.bitmap.height !== height) {
		a.contain(width, height);
	}
	if (b.bitmap.width !== width || b.bitmap.height !== height) {
		b.contain(width, height);
	}

	const diff = new jimpModule(width, height);
	const pixels = pixelmatch(
		a.bitmap.data,
		b.bitmap.data,
		diff.bitmap.data,
		width,
		height,
		{ threshold },
	);
	await diff.writeAsync(diffPath);
	const total = width * height;
	const score = total > 0 ? pixels / total : 0;
	return { score, pixels, diffPath };
}

export default function visualExtension(pi: ExtensionAPI): void {
	async function runCheck(args: VisualCheckArgs, cwd: string): Promise<VisualCheckResult> {
		const puppeteer = await ensurePuppeteer();
		if (!puppeteer) {
			throw new Error(
				"puppeteer-core is not installed. Add it to the felix-pi package dependencies to enable visual checks.",
			);
		}

		const outDir = args.outDir ? resolve(cwd, args.outDir) : resolve(cwd, ".pi", "visual");
		await mkdir(outDir, { recursive: true });

		const viewport = {
			width: args.viewport?.width ?? DEFAULT_VIEWPORT.width,
			height: args.viewport?.height ?? DEFAULT_VIEWPORT.height,
		};

		const targetName = args.target.replace(/[^a-z0-9]+/gi, "-").replace(/^-+|-+$/g, "").slice(0, 60);
		const screenshot = resolve(outDir, `${targetName}-${viewport.width}x${viewport.height}.png`);
		const targetUrl = await resolvePath(args.target, cwd);
		await capture(puppeteer, targetUrl, viewport, screenshot);

		const result: VisualCheckResult = { screenshot };

		if (args.compare) {
			const baselineName = args.compare.replace(/[^a-z0-9]+/gi, "-").replace(/^-+|-+$/g, "").slice(0, 60);
			const baseline = resolve(outDir, `${baselineName}-${viewport.width}x${viewport.height}.png`);
			const compareUrl = await resolvePath(args.compare, cwd);
			await capture(puppeteer, compareUrl, viewport, baseline);
			const diffPath = resolve(outDir, `${targetName}-diff-${viewport.width}x${viewport.height}.png`);
			const threshold = args.threshold ?? DEFAULT_THRESHOLD;
			const diff = await compareImages(screenshot, baseline, diffPath, threshold);
			result.baseline = baseline;
			result.diff = diff;
		}

		return result;
	}

	pi.registerTool({
		name: "visual_check",
		label: "Visual check",
		description:
			"Capture a screenshot of a URL or local file at a given viewport, and optionally compare it to a baseline image. Returns paths to the screenshot and diff.",
		parameters: {
			type: "object",
			properties: {
				target: {
					type: "string",
					description: "URL or local file path to capture.",
				},
				viewport: {
					type: "object",
					properties: {
						width: { type: "number" },
						height: { type: "number" },
					},
				},
				compare: {
					type: "string",
					description: "Optional URL or local file path to compare against.",
				},
				threshold: {
					type: "number",
					description: "Diff threshold from 0 to 1. Default 0.01.",
				},
				outDir: {
					type: "string",
					description: "Directory for output images. Default .pi/visual.",
				},
			},
			required: ["target"],
			additionalProperties: false,
		},
		async execute(_id, args, _signal, _onUpdate, ctx) {
			const cwd = ctx.cwd;
			const result = await runCheck(args as VisualCheckArgs, cwd);
			const text = result.diff
				? `Screenshot: ${result.screenshot}\nBaseline: ${result.baseline}\nDiff: ${result.diff.pixels} pixels changed (${(result.diff.score * 100).toFixed(2)}%) → ${result.diff.diffPath}`
				: `Screenshot: ${result.screenshot}`;
			return {
				content: [{ type: "text", text }],
				details: result,
			};
		},
	});

	pi.registerCommand("visual-check", {
		description: "Capture and optionally compare a screenshot",
		handler: async (args: string, ctx: ExtensionCommandContext) => {
			const [target, compare] = args.trim().split(/\s+/);
			if (!target) {
				ctx.ui.notify("Usage: /visual-check <url-or-path> [compare-url-or-path]", "error");
				return;
			}
			try {
				const result = await runCheck({ target, compare }, ctx.session.cwd);
				ctx.ui.notify(`Screenshot saved: ${result.screenshot}`, "info");
			} catch (err) {
				ctx.ui.notify(String(err), "error");
			}
		},
	});
}
