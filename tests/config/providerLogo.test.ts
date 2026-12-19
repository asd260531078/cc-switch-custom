import { describe, expect, it } from "vitest";
import { providerSchema } from "@/lib/schemas/provider";

describe("optional website logo", () => {
  const logo = providerSchema.shape.iconUrl;
  it.each([
    undefined,
    "",
    "https://cdn.example.org/A%2FB?Sig=A+B",
    "https://8.8.8.8:8443/logo",
    "https://[2606:4700:4700::1111]/icon",
  ])("keeps %s intact", (value) => {
    expect(logo.parse(value)).toBe(value);
  });
  it.each([
    "not a url",
    "http://a.example",
    "https://user:pw@example.org/logo",
    "https://@example.org",
    "https://localhost",
    "https://test.local",
    "https://127.1/",
    "https://192.168.2.2",
    "https://[::1]/",
    "https://[2001:db8::1]/",
    "https://example.org:0/logo",
    "https://example.org/a b",
    "https://example.org/" + "a".repeat(2048),
  ])("rejects invalid or non-public logos (#%#)", (value) => {
    expect(logo.safeParse(value).success).toBe(false);
  });
});
