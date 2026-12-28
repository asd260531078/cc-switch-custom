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

// 选择 ID 使用数组下标；官方新增预设必须追加，旧预设不能被插入挤走。
const catalogs: Array<{
  app: string;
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
      [96, "Token-AI"],
      [97, "MX-AI"],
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
      "OspreyAI",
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
      "MyToken API",
      "ModelGo",
      "MiniMax Pay-as-you-go",
      "MiniMax Pay-as-you-go en",
      "OpenKodo",
      "Vercel Token Pass",
      "OpenDesign",
      "Anthropic API",
      "LAYSO AI",
      "DeepRouter",
      "NOVA AI",
    ],
  },
  {
    app: "claudeDesktop",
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
      [92, "Token-AI"],
      [93, "MX-AI"],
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
      "OspreyAI",
      "OpenAI API",
      "ClinePass",
      "TokenPlus",
      "StringAI",
      "APIONE",
      "FastAIToken",
      "XingChenAGI",
      "Command Code",
      "MyToken API",
      "ModelGo",
      "MiniMax Pay-as-you-go",
      "MiniMax Pay-as-you-go en",
      "OpenKodo",
      "Vercel Token Pass",
      "OpenDesign",
      "LAYSO AI",
      "DeepRouter",
      "NOVA AI",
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
      [95, "Token-AI"],
      [96, "MX-AI"],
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
      "OspreyAI",
      "OpenAI API",
      "ClinePass",
      "Genesis",
      "TokenPlus",
      "StringAI",
      "APIONE",
      "FastAIToken",
      "XingChenAGI",
      "MyToken API",
      "ModelGo",
      "MiniMax Pay-as-you-go",
      "MiniMax Pay-as-you-go en",
      "OpenKodo",
      "Vercel Token Pass",
      "OpenDesign",
      "LAYSO AI",
      "DeepRouter",
      "NOVA AI",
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
      [27, "Token-AI"],
      [28, "MX-AI"],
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
      "OspreyAI",
      "TeamoRouter",
      "Compshare",
      "CCSub",
      "Micu",
      "DMXAPI",
      "SudoCode.chat",
      "StringAI",
      "APIONE",
      "FastAIToken",
      "MyToken API",
      "ModelGo",
      "Gemini API",
      "LAYSO AI",
      "DeepRouter",
      "NOVA AI",
    ],
  },
  {
    app: "grokBuild",
    presets: grokBuildProviderPresets,
    oldCount: 56,
    stableIds: [
      [0, "PackyCode"],
      [7, "Shengsuanyun"],
      [31, "xAI (Grok)"],
      [37, "PIPELLM"],
      [40, "Token-AI"],
      [41, "MX-AI"],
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
      "MyToken API",
      "ModelGo",
      "LAYSO AI",
      "DeepRouter",
      "NOVA AI",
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
      [84, "Token-AI"],
      [85, "MX-AI"],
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
      "OspreyAI",
      "TeamoRouter Claude",
      "ClinePass",
      "TokenPlus",
      "StringAI",
      "APIONE",
      "FastAIToken",
      "XingChenAGI",
      "MyToken API",
      "ModelGo",
      "MiniMax Pay-as-you-go",
      "MiniMax Pay-as-you-go en",
      "OpenKodo",
      "Vercel Token Pass",
      "OpenDesign",
      "LAYSO AI",
      "DeepRouter",
      "NOVA AI",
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
      [83, "Token-AI"],
      [84, "MX-AI"],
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
      "OspreyAI",
      "TeamoRouter Claude",
      "ClinePass",
      "TokenPlus",
      "StringAI",
      "APIONE",
      "FastAIToken",
      "XingChenAGI",
      "MyToken API",
      "ModelGo",
      "MiniMax Pay-as-you-go",
      "MiniMax Pay-as-you-go en",
      "OpenKodo",
      "Vercel Token Pass",
      "OpenDesign",
      "LAYSO AI",
      "DeepRouter",
      "NOVA AI",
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
      [83, "Token-AI"],
      [84, "MX-AI"],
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
      "OspreyAI",
      "TeamoRouter Claude",
      "OpenAI API",
      "ClinePass",
      "TokenPlus",
      "StringAI",
      "APIONE",
      "FastAIToken",
      "XingChenAGI",
      "MyToken API",
      "ModelGo",
      "MiniMax Pay-as-you-go",
      "MiniMax Pay-as-you-go en",
      "OpenKodo",
      "OpenDesign",
      "LAYSO AI",
      "DeepRouter",
      "NOVA AI",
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
      [78, "Token-AI"],
      [79, "MX-AI"],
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
      "OspreyAI",
      "TeamoRouter Claude",
      "ClinePass",
      "TokenPlus",
      "Genesis",
      "Mistral AI",
      "StringAI",
      "APIONE",
      "FastAIToken",
      "XingChenAGI",
      "MyToken API",
      "ModelGo",
      "MiniMax Pay-as-you-go",
      "MiniMax Pay-as-you-go en",
      "OpenKodo",
      "Vercel Token Pass",
      "OpenDesign",
      "LAYSO AI",
      "DeepRouter",
      "NOVA AI",
    ],
  },
];

describe("provider preset selection IDs across upstream syncs", () => {
  it("keeps the retired WorkBuddy slot hidden and appends new Chat presets", () => {
    const retired = workbuddyProviderPresets[121];
    expect(retired.name).toBe("Command Code");
    expect(isVisibleProviderPreset(retired)).toBe(false);
    expect(workbuddyProviderPresets[122].name).toBe("Together AI");
    expect(workbuddyProviderPresets[144].name).toBe("Token-AI");
    expect(workbuddyProviderPresets[154].name).toBe("OpenDesign");
    expect(workbuddyProviderPresets[155].name).toBe("LAYSO AI");
    expect(workbuddyProviderPresets[156].name).toBe("DeepRouter");
    expect(workbuddyProviderPresets[157].name).toBe("NOVA AI");
  });

  it("appends shared Chat presets after existing CodeBuddy and ZCode entries", () => {
    expect(codebuddyProviderPresets[4].name).toBe("Token-AI");
    expect(codebuddyProviderPresets[9].name).toBe("OpenDesign");
    expect(codebuddyProviderPresets[10].name).toBe("DeepRouter");
    expect(codebuddyProviderPresets[56].name).toBe("LAYSO AI");
    expect(codebuddyProviderPresets[57].name).toBe("NOVA AI");
    expect(zcodeProviderPresets[8].name).toBe("Token-AI");
    expect(zcodeProviderPresets[14].name).toBe("OpenDesign");
    expect(zcodeProviderPresets[15].name).toBe("DeepRouter");
    expect(zcodeProviderPresets[62].name).toBe("LAYSO AI");
    expect(zcodeProviderPresets[63].name).toBe("NOVA AI");
  });

  it("keeps the MCode-only OpenAI API entry before newly inherited Pi entries", () => {
    expect(
      mcodeProviderPresets.slice(125, 129).map((preset) => preset.name),
    ).toEqual(["OpenAI API", "APIONE", "FastAIToken", "XingChenAGI"]);
  });

  it("appends NOVA AI after existing Pi and client-only presets", () => {
    expect(dshProviderPresets[137].name).toBe("Command Code");
    expect(dshProviderPresets[138].name).toBe("NOVA AI");
    expect(stepcodeProviderPresets[138].name).toBe("OpenAI API");
    expect(stepcodeProviderPresets[139].name).toBe("NOVA AI");
    expect(mcodeProviderPresets[137].name).toBe("DeepRouter");
    expect(mcodeProviderPresets[138].name).toBe("NOVA AI");
  });

  it.each(catalogs)(
    "$app retains old selection IDs and appends new presets",
    ({ presets, oldCount, stableIds, appended }) => {
      for (const [index, name] of stableIds) {
        expect(presets[index]?.name, name).toBe(name);
      }
      expect(presets.slice(oldCount).map((preset) => preset.name)).toEqual(
        appended,
      );
      expect(new Set(presets.map((preset) => preset.name)).size).toBe(
        presets.length,
      );
    },
  );
});
