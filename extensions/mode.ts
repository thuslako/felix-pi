/**
 * Felix mode extension
 *
 * Gives Felix skills enforceable modes. Each mode restricts the tools the model can see,
 * so planning stays planning and design stays design.
 *
 * Commands:
 *   /mode:plan    - Read-only exploration and planning
 *   /mode:design  - Design and architecture work (read-only)
 *   /mode:code    - Full build access
 *   /mode:review  - Review diffs and code (read-only)
 *   /mode:off     - Restore normal tool access
 */

import type { ExtensionAPI, ExtensionContext } from "@earendil-works/pi-coding-agent";

const MODES = ["plan", "design", "code", "review"] as const;
type Mode = (typeof MODES)[number];

interface ModeState {
	mode?: Mode;
	toolsBeforeMode?: string[];
}

const READ_ONLY_TOOLS = new Set<string>([
	"read",
	"bash",
	"find",
	"ls",
	"grep",
	"git_log",
	"git_diff",
	"git_status",
	"git_show",
	"question",
]);

const WRITE_TOOLS = new Set<string>(["edit", "write"]);

export default function modeExtension(pi: ExtensionAPI): void {
	let currentMode: Mode | undefined;
	let toolsBeforeMode: string[] | undefined;

	function persistState() {
		pi.appendEntry<ModeState>("felix-mode", { mode: currentMode, toolsBeforeMode });
	}

	function restoreFromBranch(ctx: ExtensionContext) {
		const branchEntries = ctx.sessionManager.getBranch();
		for (let i = branchEntries.length - 1; i >= 0; i--) {
			const entry = branchEntries[i];
			if (entry.type === "custom" && entry.customType === "felix-mode") {
				const data = entry.data as ModeState | undefined;
				if (data?.mode) {
					applyMode(data.mode, data.toolsBeforeMode ?? pi.getActiveTools(), false);
					return;
				}
			}
		}
		clearMode(false);
	}

	function allowedTools(mode: Mode, baseline: string[]): string[] {
		const baselineSet = new Set(baseline);
		switch (mode) {
			case "plan":
			case "design":
			case "review":
				return [...new Set([...baseline.filter((t) => !WRITE_TOOLS.has(t)), ...[...READ_ONLY_TOOLS].filter((t) => baselineSet.has(t))])];
			case "code":
				return baseline;
		}
	}

	function applyMode(mode: Mode, baseline: string[], notify: boolean) {
		if (toolsBeforeMode === undefined) {
			toolsBeforeMode = baseline;
		}
		currentMode = mode;
		pi.setActiveTools(allowedTools(mode, toolsBeforeMode));
		persistState();
		if (notify) {
			// ctx is not available here for all call sites; use a transient notify if possible
		}
	}

	function clearMode(notify: boolean) {
		if (toolsBeforeMode) {
			pi.setActiveTools(toolsBeforeMode);
		}
		currentMode = undefined;
		toolsBeforeMode = undefined;
		persistState();
	}

	for (const mode of MODES) {
		pi.registerCommand(`mode:${mode}`, {
			description: `Switch to ${mode} mode`,
			handler: async (_args, ctx) => {
				applyMode(mode, pi.getActiveTools(), true);
				ctx.ui.notify(`Felix ${mode} mode active.`, "info");
				updateStatus(ctx);
			},
		});
	}

	pi.registerCommand("mode:off", {
		description: "Restore normal tool access",
		handler: async (_args, ctx) => {
			clearMode(true);
			ctx.ui.notify("Felix mode disabled. Full access restored.", "info");
			updateStatus(ctx);
		},
	});

	function updateStatus(ctx: ExtensionContext) {
		if (currentMode) {
			ctx.ui.setStatus("felix-mode", `🔒 ${currentMode}`);
		} else {
			ctx.ui.setStatus("felix-mode", undefined);
		}
	}

	pi.on("session_start", async (_event, ctx) => {
		restoreFromBranch(ctx);
		updateStatus(ctx);
	});

	pi.on("session_tree", async (_event, ctx) => {
		restoreFromBranch(ctx);
		updateStatus(ctx);
	});

	// Block write tools in read-only modes
	pi.on("tool_call", async (event) => {
		if (!currentMode || currentMode === "code") return;
		if (WRITE_TOOLS.has(event.toolName)) {
			return {
				block: true,
				reason: `${currentMode} mode is read-only. Use /mode:code to enable ${event.toolName}.`,
			};
		}
	});
}
