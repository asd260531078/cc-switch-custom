import { describe, expect, it } from "vitest";
import { parse as parseToml } from "smol-toml";
import { featuredProviderSites } from "@/config/featuredProviderSites";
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

function findPreset<T extends { name: string }>(presets: T[], name: string): T {
  const preset = presets.find((item) => item.name === name);
  if (!preset) throw new Error(`Missing preset: ${name}`);
  return preset;
}

describe("featured provider sites", () => {
  it.each(catalogs)(
    "%s pins Token-AI, MX-AI, MyToken API and NOVA AI in that order without changing preset IDs",
    (_, presets) => {
      const entries = presets.map((preset, index) => ({
        id: String(index),
        preset,
      }));
      const before = [...entries];
      {
        const visible = getVisiblePresetRows(entries, {
          query: "",
          t: (key) => key,
        }).flatMap(({ row }) => row.versions);
        expect(visible.slice(0, 4).map((entry) => entry.preset.name)).toEqual([
          "Token-AI",
          "MX-AI",
          "MyToken API",
          "NOVA AI",
        ]);
        for (const entry of visible.slice(0, 4)) {
          expect(entry).toBe(entries[Number(entry.id)]);
          expect(JSON.stringify(entry.preset)).not.toContain("gpt-5.6-sol");
          expect(entry.preset.category).toBe("third_party");
          expect(entry.preset.isPartner).not.toBe(true);
        }
        expect(visible.some((entry) => entry.preset.name === "PackyCode")).toBe(
          false,
        );
        for (const [index, url, queries] of [
          [2, "https://mytk.lol", ["十方", "shifang", "MyToken", "mytk.lol"]],
          [
            3,
            "https://aitk.lol",
            ["马飞", "马飞服务器", "mafei", "NOVA AI", "novaai", "aitk.lol"],
          ],
        ] as const) {
          expect(
            entries.filter(({ preset }) => preset.websiteUrl === url),
          ).toHaveLength(1);
          for (const query of queries) {
            expect(
              getVisiblePresetRows(entries, { query, t: (key) => key }).flatMap(
                ({ row }) => row.versions,
              ),
            ).toEqual([visible[index]]);
          }
        }
        const searched = getVisiblePresetRows(entries, {
          query: "MX-AI",
          t: (key) => key,
        });
        expect(searched.map(({ row }) => row.versions[0].preset.name)).toEqual([
          "MX-AI",
        ]);
      }
      expect(entries).toEqual(before);
    },
  );

  it.each([
    ["Token-AI", "https://tken.lol"],
    ["MX-AI", "https://mxzzz.xyz"],
    ["MyToken API", "https://mytk.lol"],
    ["NOVA AI", "https://aitk.lol"],
  ])(
    "%s uses the requested website origin for every app, with the appropriate API path",
    (name, origin) => {
      const chat = name === "MX-AI" || name === "NOVA AI";
      const format = chat ? "openai_chat" : "openai_responses";
      const site = featuredProviderSites.find(
        (item) => item.preset.name === name,
      )!;
      expect(site.apiBaseUrl).toBe(origin);
      expect(site.preset.websiteUrl).toBe(origin);
      const claudePreset = findPreset(providerPresets, name);
      expect(claudePreset.apiFormat).toBe(format);
      const claude = claudePreset.settingsConfig as {
        env: Record<string, string>;
      };
      expect(claude.env).toMatchObject({
        ANTHROPIC_BASE_URL: origin + "/v1",
        ANTHROPIC_AUTH_TOKEN: "",
        ANTHROPIC_MODEL: "gpt-6.3-astra",
        ANTHROPIC_DEFAULT_OPUS_MODEL: "gpt-6.3-astra",
        ANTHROPIC_DEFAULT_SONNET_MODEL: "gpt-6.3-astra",
        ANTHROPIC_DEFAULT_HAIKU_MODEL: "gpt-6.3-astra",
      });
      expect(findPreset(claudeDesktopProviderPresets, name)).toMatchObject({
        baseUrl: origin + "/v1",
        mode: "proxy",
        modelRoutes: [{ upstreamModel: "gpt-6.3-astra" }],
        apiFormat: format,
      });
      const codex = findPreset(codexProviderPresets, name);
      expect(codex.apiFormat).toBe(format);
      const codexConfig = parseToml(codex.config!) as any;
      expect(codexConfig.model).toBe("gpt-6.3-astra");
      expect(codexConfig.model_providers.custom).toMatchObject({
        base_url: origin + "/v1",
        wire_api: "responses",
        requires_openai_auth: false,
      });
      expect(codex.auth).toEqual({ OPENAI_API_KEY: "" });
      const gemini = findPreset(geminiProviderPresets, name);
      expect(gemini.baseURL).toBe(origin);
      expect((gemini.settingsConfig as any).env).toMatchObject({
        GOOGLE_GEMINI_BASE_URL: origin,
        GEMINI_MODEL:
          name === "MyToken API" || name === "NOVA AI"
            ? "gemini-3.8-flash"
            : "gemini-3.6-flash",
        GEMINI_API_KEY: "",
      });
      expect(
        findPreset(opencodeProviderPresets, name).settingsConfig.options
          .baseURL,
      ).toBe(origin + "/v1");
      expect(
        findPreset(openclawProviderPresets, name).settingsConfig.baseUrl,
      ).toBe(origin + "/v1");
      expect(
        findPreset(hermesProviderPresets, name).settingsConfig.base_url,
      ).toBe(origin + "/v1");
      expect(findPreset(piProviderPresets, name).settingsConfig).toMatchObject({
        baseUrl: origin + "/v1",
        api: chat ? "openai-completions" : "openai-responses",
        apiKey: "",
        models: [{ id: "gpt-6.3-astra" }],
      });
      expect(
        findPreset(zcodeProviderPresets, name).settingsConfig,
      ).toMatchObject({
        kind: "openai-compatible",
        options: { baseURL: origin + "/v1", apiKey: "" },
        models: { "gpt-6.3-astra": { name: "gpt-6.3-astra" } },
      });
      expect(
        findPreset(qoderProviderPresets, name).settingsConfig,
      ).toMatchObject({
        protocol: chat ? "openai" : "openai-responses",
        baseUrl: origin + "/v1",
        model: "gpt-6.3-astra",
      });
      expect(findPreset(codebuddyProviderPresets, name).providerKey).toBe("");
      for (const settings of [
        findPreset(codebuddyProviderPresets, name).settingsConfig,
        findPreset(workbuddyProviderPresets, name).settingsConfig,
      ]) {
        expect(settings).toMatchObject({
          vendor: name,
          url: origin + "/v1/chat/completions",
          apiKey: "",
        });
      }
      expect(
        findPreset(workbuddyProviderPresets, name).settingsConfig.models[0].id,
      ).toBe("gpt-6.3-astra");
      const grok = parseToml(
        findPreset(grokBuildProviderPresets, name).config!,
      ) as any;
      expect(grok.model_providers.custom.base_url).toBe(origin + "/v1");
    },
  );

  it("bundles the original site logos and exposes searchable display names", () => {
    for (const site of featuredProviderSites) {
      const icon = site.preset.icon;
      expect(hasIcon(icon)).toBe(true);
      expect(isUrlIcon(icon)).toBe(true);
      expect(getIconUrl(icon)).toContain(icon + ".webp");
      expect(getIconUrl(icon)).not.toMatch(/^https?:/);
      expect(getIconMetadata(icon)?.displayName).toBe(site.preset.name);
    }
  });
});
