import type { AppId } from "@/lib/api";

// Form IDs historically used the array index. Leave retired slots unused
// so removing templates cannot make an old ID point to another provider.
// Keep these in ascending order. Qoder uses provider keys instead of numbers.
const retiredSlots: Partial<Record<AppId, number[]>> = {
  claude: [96, 97, 153, 163],
  "claude-desktop": [92, 93, 143, 152],
  codex: [95, 96, 151, 160],
  gemini: [27, 28, 58, 63],
  grokbuild: [40, 41, 61, 65],
  opencode: [83, 84, 124, 132],
  openclaw: [83, 84, 136, 145],
  hermes: [84, 85, 135, 144],
  zcode: [8, 9, 10, 63],
  pi: [78, 79, 131, 140],
  omp: [78, 79, 130, 139],
  stepcode: [78, 79, 129, 139],
  dsh: [77, 78, 128, 138],
  mcode: [77, 78, 129, 138],
  workbuddy: [144, 145, 146, 157],
  codebuddy: [4, 5, 6, 57],
  kimi: [77, 78, 129, 138],
  copilot: [77, 78, 128, 137],
};

export function presetSlot(app: AppId, index: number): number {
  let slot = index;
  for (const retired of retiredSlots[app === "agy" ? "gemini" : app] ?? []) {
    if (slot < retired) break;
    slot++;
  }
  return slot;
}

export function presetAtSlot<T>(
  app: AppId,
  presets: readonly T[],
  slot: number,
): T | undefined {
  let index = slot;
  for (const retired of retiredSlots[app === "agy" ? "gemini" : app] ?? []) {
    if (slot === retired) return undefined;
    if (slot < retired) break;
    index--;
  }
  return presets[index];
}
