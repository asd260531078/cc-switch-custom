import { describe, expect, it } from "vitest";
import { PRESET_SEARCH_ALIASES } from "@/config/presetSearchAliases";
import { providerPresets } from "@/config/claudeProviderPresets";
import { claudeDesktopProviderPresets } from "@/config/claudeDesktopProviderPresets";
import { codexProviderPresets } from "@/config/codexProviderPresets";
import { geminiProviderPresets } from "@/config/geminiProviderPresets";
import { opencodeProviderPresets } from "@/config/opencodeProviderPresets";
import { openclawProviderPresets } from "@/config/openclawProviderPresets";
import { hermesProviderPresets } from "@/config/hermesProviderPresets";
import { stepcodeProviderPresets } from "@/config/stepcodeProviderPresets";
import { piProviderPresets } from "@/config/piProviderPresets";
import { codebuddyProviderPresets } from "@/config/codebuddyProviderPresets";
import { dshProviderPresets } from "@/config/dshProviderPresets";
import { kimiProviderPresets } from "@/config/kimiProviderPresets";
import { mcodeProviderPresets } from "@/config/mcodeProviderPresets";
import { ompProviderPresets } from "@/config/ompProviderPresets";
import { workbuddyProviderPresets } from "@/config/workbuddyProviderPresets";
import { qoderProviderPresets } from "@/config/qoderProviderPresets";
import { zcodeProviderPresets } from "@/config/zcodeProviderPresets";
import { copilotProviderPresets } from "@/config/copilotProviderPresets";
import {
  grokBuildOfficialPreset,
  grokBuildProviderPresets,
} from "@/config/grokBuildProviderPresets";
import {
  getVisiblePresetRows,
  type AnyPreset,
} from "@/components/providers/forms/ProviderPresetSelector";
import {
  getIconMetadata,
  getIconUrl,
  hasIcon,
  iconList,
  isUrlIcon,
} from "@/icons/extracted";

const catalogs: [string, AnyPreset[]][] = [
  ["Claude Code", providerPresets],
  ["Claude Desktop", claudeDesktopProviderPresets],
  ["Codex", codexProviderPresets],
  ["Gemini", geminiProviderPresets.filter((preset) => !preset.apiFormat)],
  ["Antigravity", geminiProviderPresets],
  ["OpenCode", opencodeProviderPresets],
  ["OpenClaw", openclawProviderPresets],
  ["Hermes", hermesProviderPresets],
  ["Pi", piProviderPresets],
  ["Step Code", stepcodeProviderPresets],
  ["codebuddy", codebuddyProviderPresets],
  ["dsh", dshProviderPresets],
  ["kimi", kimiProviderPresets],
  ["mcode", mcodeProviderPresets],
  ["omp", ompProviderPresets],
  ["workbuddy", workbuddyProviderPresets],
  ["qoder", qoderProviderPresets],
  ["zcode", zcodeProviderPresets],
  ["copilot", copilotProviderPresets],
  ["Grok Build", [grokBuildOfficialPreset, ...grokBuildProviderPresets]],
];

const retiredNames = [
  "Token-AI",
  "MX-AI",
  "MyToken API",
  "NOVA AI",
  "OspreyAI",
];
const retiredDomains = [
  "tken.lol",
  "mxzzz.xyz",
  "mytk.lol",
  "aitk.lol",
  "ospreyai.cn",
];

describe("removed relay presets", () => {
  it.each(catalogs)(
    "%s has no relay templates or searchable shortcuts",
    (_, presets) => {
      const templates = JSON.stringify(presets);
      const entries = presets.map((preset, index) => ({
        id: String(index),
        preset,
      }));
      for (const query of [
        ...retiredNames,
        ...retiredDomains,
        "十方",
        "shifang",
        "马飞",
        "mafei",
      ]) {
        expect(templates).not.toContain(query);
        expect(
          getVisiblePresetRows(entries, { query, t: (key) => key }),
        ).toEqual([]);
      }
    },
  );

  it("removes aliases and keeps local icons only for existing providers", () => {
    for (const name of retiredNames)
      expect(PRESET_SEARCH_ALIASES[name]).toBeUndefined();
    for (const icon of [
      "token-ai",
      "mx-ai",
      "mytoken",
      "nova-ai",
      "ospreyai",
    ]) {
      expect(iconList).not.toContain(icon);
      expect(getIconMetadata(icon)).toBeUndefined();
      expect(hasIcon(icon)).toBe(true);
      expect(isUrlIcon(icon)).toBe(true);
      expect(getIconUrl(icon)).toContain(
        icon + (icon === "ospreyai" ? ".png" : ".webp"),
      );
      expect(getIconUrl(icon)).not.toMatch(/^https?:/);
    }
  });
});
