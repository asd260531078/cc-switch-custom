import { describe, expect, it } from "vitest";
import { withClaudeGatewayDefaults } from "@/utils/claudeEditorOverlay";

describe("withClaudeGatewayDefaults", () => {
  const gateway = { env: { ANTHROPIC_BASE_URL: "https://gw.example" } };

  it.each(["third_party", "aggregator", "cn_official", "custom", undefined])(
    "turns auto mode server checks off for %s providers",
    (category) => {
      expect(withClaudeGatewayDefaults(gateway, category)).toEqual({
        env: {
          ANTHROPIC_BASE_URL: "https://gw.example",
          CLAUDE_CODE_AUTO_MODE_SERVER: "0",
        },
      });
    },
  );

  it.each(["official", "cloud_provider"])(
    "leaves %s providers on the default",
    (category) => {
      expect(withClaudeGatewayDefaults(gateway, category)).toBe(gateway);
    },
  );

  it.each(["https://api.anthropic.com", "https://api.anthropic.com/"])(
    "leaves official Anthropic API base URL (%s) on the default",
    (baseUrl) => {
      const officialApi = { env: { ANTHROPIC_BASE_URL: baseUrl } };
      expect(withClaudeGatewayDefaults(officialApi, "cn_official")).toBe(
        officialApi,
      );
    },
  );

  it("keeps a value the preset sets itself", () => {
    const preset = { env: { CLAUDE_CODE_AUTO_MODE_SERVER: "1" } };
    expect(withClaudeGatewayDefaults(preset, "third_party")).toBe(preset);
  });

  it.each([
    "https://api.anthropic.com",
    "https://api.anthropic.com/v1",
    "https://API.ANTHROPIC.COM/",
  ])(
    "keeps server checks for a direct official API preset at %s",
    (baseUrl) => {
      const direct = { env: { ANTHROPIC_BASE_URL: baseUrl } };
      expect(withClaudeGatewayDefaults(direct, "third_party")).toBe(direct);
    },
  );

  it.each([
    "https://api.anthropic.com.gateway.example",
    "https://api.anthropic.com@gateway.example",
    "not-a-url",
  ])("does not mistake %s for an official endpoint", (baseUrl) => {
    const preset = { env: { ANTHROPIC_BASE_URL: baseUrl } };
    expect(withClaudeGatewayDefaults(preset, "third_party")).toEqual({
      env: { ...preset.env, CLAUDE_CODE_AUTO_MODE_SERVER: "0" },
    });
  });

  it("adds env when the preset has none", () => {
    expect(withClaudeGatewayDefaults({}, "custom")).toEqual({
      env: { CLAUDE_CODE_AUTO_MODE_SERVER: "0" },
    });
  });
});
