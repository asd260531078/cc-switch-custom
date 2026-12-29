import { describe, expect, it } from "vitest";
import { providerPresets } from "@/config/claudeProviderPresets";
import { claudeDesktopProviderPresets } from "@/config/claudeDesktopProviderPresets";
import { codexProviderPresets } from "@/config/codexProviderPresets";
import { geminiProviderPresets } from "@/config/geminiProviderPresets";
import { grokBuildProviderPresets } from "@/config/grokBuildProviderPresets";
import { hermesProviderPresets } from "@/config/hermesProviderPresets";
import { openclawProviderPresets } from "@/config/openclawProviderPresets";
import { opencodeProviderPresets } from "@/config/opencodeProviderPresets";
import { dshProviderPresets } from "@/config/dshProviderPresets";
import { stepcodeProviderPresets } from "@/config/stepcodeProviderPresets";
import { mcodeProviderPresets } from "@/config/mcodeProviderPresets";
import { codebuddyProviderPresets } from "@/config/codebuddyProviderPresets";
import { workbuddyProviderPresets } from "@/config/workbuddyProviderPresets";
import { zcodeProviderPresets } from "@/config/zcodeProviderPresets";
import { isVisibleProviderPreset } from "@/config/providerPresetVisibility";
import { piProviderPresets } from "@/config/piProviderPresets";

import type { AppId } from "@/lib/api";
import { presetSlot, presetAtSlot } from "@/config/presetSlots";

// 撤下的预设编号留空，官方新增预设仍须追加。
const catalogs: Array<{
  app: AppId;
  presets: Array<{ name: string }>;
  oldCount: number;
  stableIds: Array<[number, string]>;
  appended: string[];
}> = [
  {
    app: "claude",
    presets: providerPresets,
    oldCount: 137,
    stableIds: [
      [0, "Claude Official"],
      [12, "Shengsuanyun"],
      [85, "GitHub Copilot"],
      [86, "Codex"],
      [87, "xAI (Grok)"],
      [89, "PIPELLM"],
      [95, "AICodeWith"],
      [98, "OpenAI"],
      [99, "Claude"],
      [100, "Grok"],
      [101, "Command Code"],
      [102, "模力方舟"],
      [103, "OpenModel"],
      [104, "SoruxGPT"],
      [110, "GrooRoute Pro"],
      [132, "AIComing"],
      [133, "TokenFactory"],
      [134, "Modelflare"],
      [135, "EveryAPI"],
      [136, "AllTokens"],
    ],
    appended: [
      "hao.ai",
      "DIT.ai",
      "BuyToken",
      "V-API",
      "AllTokens SI",
      "Astron MaaS",
      "Astron Coding Plan",
      "ClinePass",
      "OpenAI API",
      "TokenPlus",
      "Genesis",
      "StringAI",
      "APIONE",
      "FastAIToken",
      "XingChenAGI",
      "ModelGo",
      "MiniMax Pay-as-you-go",
      "MiniMax Pay-as-you-go en",
      "OpenKodo",
      "Vercel Token Pass",
      "OpenDesign",
      "Anthropic API",
      "LAYSO AI",
      "DeepRouter",
      "WahoAI",
    ],
  },
  {
    app: "claude-desktop",
    presets: claudeDesktopProviderPresets,
    oldCount: 129,
    stableIds: [
      [0, "Claude Desktop Official"],
      [12, "Shengsuanyun"],
      [51, "GitHub Copilot"],
      [52, "Codex"],
      [53, "xAI (Grok)"],
      [87, "PIPELLM"],
      [91, "AICodeWith"],
      [94, "OpenAI"],
      [95, "Claude"],
      [96, "Grok"],
      [97, "OpenModel"],
      [98, "SoruxGPT"],
      [104, "GrooRoute Pro"],
      [124, "AIComing"],
      [125, "TokenFactory"],
      [126, "Modelflare"],
      [127, "EveryAPI"],
      [128, "AllTokens"],
    ],
    appended: [
      "hao.ai",
      "DIT.ai",
      "BuyToken",
      "V-API",
      "AllTokens SI",
      "OpenAI API",
      "ClinePass",
      "TokenPlus",
      "StringAI",
      "APIONE",
      "FastAIToken",
      "XingChenAGI",
      "Command Code",
      "ModelGo",
      "MiniMax Pay-as-you-go",
      "MiniMax Pay-as-you-go en",
      "OpenKodo",
      "Vercel Token Pass",
      "OpenDesign",
      "LAYSO AI",
      "DeepRouter",
      "WahoAI",
    ],
  },
  {
    app: "codex",
    presets: codexProviderPresets,
    oldCount: 137,
    stableIds: [
      [0, "OpenAI Official"],
      [12, "Shengsuanyun"],
      [81, "xAI (Grok)"],
      [90, "PIPELLM"],
      [94, "AICodeWith"],
      [97, "OpenAI"],
      [98, "Claude"],
      [99, "Gemini"],
      [100, "Command Code"],
      [101, "模力方舟"],
      [102, "GitHub Copilot"],
      [103, "OpenModel"],
      [104, "SoruxGPT"],
      [110, "GrooRoute Pro"],
      [132, "AIComing"],
      [133, "TokenFactory"],
      [134, "Modelflare"],
      [135, "EveryAPI"],
      [136, "AllTokens"],
    ],
    appended: [
      "hao.ai",
      "DIT.ai",
      "BuyToken",
      "V-API",
      "AllTokens SI",
      "OpenAI API",
      "ClinePass",
      "Genesis",
      "TokenPlus",
      "StringAI",
      "APIONE",
      "FastAIToken",
      "XingChenAGI",
      "ModelGo",
      "MiniMax Pay-as-you-go",
      "MiniMax Pay-as-you-go en",
      "OpenKodo",
      "Vercel Token Pass",
      "OpenDesign",
      "LAYSO AI",
      "DeepRouter",
      "WahoAI",
    ],
  },
  {
    app: "gemini",
    presets: geminiProviderPresets,
    oldCount: 39,
    stableIds: [
      [0, "Google Official"],
      [4, "Shengsuanyun"],
      [25, "AICodeWith"],
      [29, "Gemini"],
      [30, "OpenModel"],
      [31, "SoruxGPT"],
      [36, "AIComing"],
      [37, "Modelflare"],
      [38, "AllTokens"],
    ],
    appended: [
      "DIT.ai",
      "V-API",
      "AllTokens SI",
      "PatewayAI",
      "hao.ai",
      "FennoAI",
      "RunAPI",
      "GrooRoute Pro",
      "BuyToken",
      "TeamoRouter",
      "Compshare",
      "CCSub",
      "Micu",
      "DMXAPI",
      "SudoCode.chat",
      "StringAI",
      "APIONE",
      "FastAIToken",
      "ModelGo",
      "Gemini API",
      "LAYSO AI",
      "DeepRouter",
      "WahoAI",
    ],
  },
  {
    app: "grokbuild",
    presets: grokBuildProviderPresets,
    oldCount: 56,
    stableIds: [
      [0, "PackyCode"],
      [7, "Shengsuanyun"],
      [31, "xAI (Grok)"],
      [37, "PIPELLM"],
      [42, "OpenAI"],
      [43, "Claude"],
      [44, "Gemini"],
      [45, "OpenModel"],
      [46, "SoruxGPT"],
      [52, "GrooRoute Pro"],
      [53, "AIComing"],
      [54, "Modelflare"],
      [55, "AllTokens"],
    ],
    appended: [
      "hao.ai",
      "DIT.ai",
      "BuyToken",
      "V-API",
      "AllTokens SI",
      "ModelGo",
      "LAYSO AI",
      "DeepRouter",
      "WahoAI",
    ],
  },
  {
    app: "hermes",
    presets: hermesProviderPresets,
    oldCount: 122,
    stableIds: [
      [0, "Kimi"],
      [10, "Shengsuanyun"],
      [79, "PIPELLM"],
      [83, "AICodeWith"],
      [86, "OpenAI"],
      [87, "Claude"],
      [88, "Gemini"],
      [89, "Grok"],
      [90, "OpenModel"],
      [91, "SoruxGPT"],
      [97, "GrooRoute Pro"],
      [117, "AIComing"],
      [118, "TokenFactory"],
      [119, "Modelflare"],
      [120, "EveryAPI"],
      [121, "AllTokens"],
    ],
    appended: [
      "hao.ai",
      "DIT.ai",
      "BuyToken",
      "V-API",
      "AllTokens SI",
      "TeamoRouter Claude",
      "ClinePass",
      "TokenPlus",
      "StringAI",
      "APIONE",
      "FastAIToken",
      "XingChenAGI",
      "ModelGo",
      "MiniMax Pay-as-you-go",
      "MiniMax Pay-as-you-go en",
      "OpenKodo",
      "Vercel Token Pass",
      "OpenDesign",
      "LAYSO AI",
      "DeepRouter",
      "WahoAI",
    ],
  },
  {
    app: "openclaw",
    presets: openclawProviderPresets,
    oldCount: 122,
    stableIds: [
      [0, "Kimi"],
      [10, "Shengsuanyun"],
      [78, "PIPELLM"],
      [82, "AICodeWith"],
      [85, "OpenAI"],
      [86, "Claude"],
      [87, "Gemini"],
      [88, "Grok"],
      [89, "模力方舟"],
      [90, "OpenModel"],
      [91, "SoruxGPT"],
      [97, "GrooRoute Pro"],
      [117, "AIComing"],
      [118, "TokenFactory"],
      [119, "Modelflare"],
      [120, "EveryAPI"],
      [121, "AllTokens"],
    ],
    appended: [
      "hao.ai",
      "DIT.ai",
      "BuyToken",
      "V-API",
      "AllTokens SI",
      "OpenAI API",
      "TeamoRouter Claude",
      "ClinePass",
      "TokenPlus",
      "StringAI",
      "APIONE",
      "FastAIToken",
      "XingChenAGI",
      "ModelGo",
      "MiniMax Pay-as-you-go",
      "MiniMax Pay-as-you-go en",
      "OpenKodo",
      "Vercel Token Pass",
      "OpenDesign",
      "LAYSO AI",
      "DeepRouter",
      "WahoAI",
    ],
  },
  {
    app: "opencode",
    presets: opencodeProviderPresets,
    oldCount: 110,
    stableIds: [
      [0, "Kimi"],
      [10, "Shengsuanyun"],
      [76, "PIPELLM"],
      [82, "AICodeWith"],
      [85, "OpenAI"],
      [86, "Claude"],
      [87, "Gemini"],
      [88, "Grok"],
      [89, "模力方舟"],
      [90, "OpenModel"],
      [91, "SoruxGPT"],
      [97, "GrooRoute Pro"],
      [105, "AIComing"],
      [106, "TokenFactory"],
      [107, "Modelflare"],
      [108, "EveryAPI"],
      [109, "AllTokens"],
    ],
    appended: [
      "hao.ai",
      "DIT.ai",
      "BuyToken",
      "V-API",
      "AllTokens SI",
      "TeamoRouter Claude",
      "OpenAI API",
      "ClinePass",
      "TokenPlus",
      "StringAI",
      "APIONE",
      "FastAIToken",
      "XingChenAGI",
      "ModelGo",
      "MiniMax Pay-as-you-go",
      "MiniMax Pay-as-you-go en",
      "OpenKodo",
      "OpenDesign",
      "LAYSO AI",
      "DeepRouter",
      "WahoAI",
    ],
  },
  {
    app: "pi",
    presets: piProviderPresets,
    oldCount: 116,
    stableIds: [
      [0, "Kimi"],
      [10, "Shengsuanyun"],
      [66, "PIPELLM"],
      [67, "AICodeWith"],
      [80, "OpenAI"],
      [81, "Claude"],
      [82, "Gemini"],
      [83, "Grok"],
      [85, "模力方舟"],
      [86, "OpenModel"],
      [88, "SoruxGPT"],
      [94, "GrooRoute Pro"],
      [111, "AIComing"],
      [112, "TokenFactory"],
      [113, "Modelflare"],
      [114, "EveryAPI"],
      [115, "AllTokens"],
    ],
    appended: [
      "hao.ai",
      "DIT.ai",
      "BuyToken",
      "V-API",
      "AllTokens SI",
      "TeamoRouter Claude",
      "ClinePass",
      "TokenPlus",
      "Genesis",
      "Mistral AI",
      "StringAI",
      "APIONE",
      "FastAIToken",
      "XingChenAGI",
      "ModelGo",
      "MiniMax Pay-as-you-go",
      "MiniMax Pay-as-you-go en",
      "OpenKodo",
      "Vercel Token Pass",
      "OpenDesign",
      "LAYSO AI",
      "DeepRouter",
      "WahoAI",
    ],
  },
];

describe("provider preset selection IDs across upstream syncs", () => {
  it("preserves the WorkBuddy-only rows and the shared Chat entries", () => {
    const retired = presetAtSlot("workbuddy", workbuddyProviderPresets, 121)!;
    expect(retired.name).toBe("Command Code");
    expect(isVisibleProviderPreset(retired)).toBe(false);
    expect(presetAtSlot("workbuddy", workbuddyProviderPresets, 122)?.name).toBe(
      "Together AI",
    );
    expect(
      presetAtSlot("workbuddy", workbuddyProviderPresets, 144),
    ).toBeUndefined();
    expect(presetAtSlot("workbuddy", workbuddyProviderPresets, 154)?.name).toBe(
      "OpenDesign",
    );
    expect(presetAtSlot("workbuddy", workbuddyProviderPresets, 155)?.name).toBe(
      "LAYSO AI",
    );
    expect(presetAtSlot("workbuddy", workbuddyProviderPresets, 156)?.name).toBe(
      "DeepRouter",
    );
    expect(presetAtSlot("codebuddy", codebuddyProviderPresets, 9)?.name).toBe(
      "OpenDesign",
    );
    expect(presetAtSlot("codebuddy", codebuddyProviderPresets, 10)?.name).toBe(
      "DeepRouter",
    );
    expect(presetAtSlot("codebuddy", codebuddyProviderPresets, 56)?.name).toBe(
      "LAYSO AI",
    );
    expect(presetAtSlot("zcode", zcodeProviderPresets, 14)?.name).toBe(
      "OpenDesign",
    );
    expect(presetAtSlot("zcode", zcodeProviderPresets, 15)?.name).toBe(
      "DeepRouter",
    );
    expect(presetAtSlot("zcode", zcodeProviderPresets, 62)?.name).toBe(
      "LAYSO AI",
    );
  });

  it("leaves retired WorkBuddy and Pi IDs empty and appends WahoAI", () => {
    expect(
      presetAtSlot("workbuddy", workbuddyProviderPresets, 96),
    ).toBeUndefined();
    expect(presetAtSlot("workbuddy", workbuddyProviderPresets, 149)?.name).toBe(
      "ModelGo",
    );
    expect(presetAtSlot("workbuddy", workbuddyProviderPresets, 158)?.name).toBe(
      "WahoAI",
    );
    expect(presetAtSlot("pi", piProviderPresets, 121)).toBeUndefined();
    expect(presetAtSlot("pi", piProviderPresets, 141)?.name).toBe("WahoAI");
  });

  it("preserves client-only rows among inherited Pi entries", () => {
    expect(
      [125, 126, 127, 128].map(
        (slot) => presetAtSlot("mcode", mcodeProviderPresets, slot)?.name,
      ),
    ).toEqual(["OpenAI API", "APIONE", "FastAIToken", "XingChenAGI"]);
    expect(presetAtSlot("dsh", dshProviderPresets, 137)?.name).toBe(
      "Command Code",
    );
    expect(presetAtSlot("stepcode", stepcodeProviderPresets, 138)?.name).toBe(
      "OpenAI API",
    );
    expect(presetAtSlot("mcode", mcodeProviderPresets, 137)?.name).toBe(
      "DeepRouter",
    );
  });

  it("skips retired slots in both directions, including future appends", () => {
    for (const slot of [96, 97, 142, 153, 163])
      expect(presetAtSlot("claude", providerPresets, slot)).toBeUndefined();
    expect(presetSlot("claude", 159)).toBe(164);
    expect(presetSlot("agy", 27)).toBe(29);
    expect(presetAtSlot("agy", geminiProviderPresets, 29)?.name).toBe("Gemini");
  });

  it.each(catalogs)(
    "$app retains old selection IDs and appends new presets",
    ({ app, presets, oldCount, stableIds, appended }) => {
      for (const [index, name] of stableIds) {
        expect(presetAtSlot(app, presets, index)?.name, name).toBe(name);
      }
      expect(
        presets
          .filter((_, index) => presetSlot(app, index) >= oldCount)
          .map((preset) => preset.name),
      ).toEqual(appended);
      expect(new Set(presets.map((preset) => preset.name)).size).toBe(
        presets.length,
      );
    },
  );
});
