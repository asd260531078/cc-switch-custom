// Names and logos verified against each site's public /api/status.
// API addresses use the website domains explicitly requested by the user.
// API roots omit /v1; adapters that need a versioned base add it explicitly.
const originalSites = [
  {
    key: "token-ai",
    apiBaseUrl: "https://tken.lol",
    geminiModel: "gemini-3.6-flash",
    preset: {
      name: "Token-AI",
      websiteUrl: "https://tken.lol",
      category: "third_party" as const,
      icon: "token-ai",
    },
  },
  {
    key: "mx-ai",
    apiBaseUrl: "https://mxzzz.xyz",
    geminiModel: "gemini-3.6-flash",
    preset: {
      name: "MX-AI",
      websiteUrl: "https://mxzzz.xyz",
      category: "third_party" as const,
      icon: "mx-ai",
    },
  },
];

const additionalSites = [
  {
    key: "mytoken",
    apiBaseUrl: "https://mytk.lol",
    geminiModel: "gemini-3.8-flash",
    preset: {
      name: "MyToken API",
      websiteUrl: "https://mytk.lol",
      category: "third_party" as const,
      icon: "mytoken",
    },
  },
];

export const featuredProviderSites = [...originalSites, ...additionalSites];

// Nine catalogs use array indices as selection IDs and have other presets
// after the original pair. Pinning is independent of those storage positions.
export function mapFeaturedPresets<T>(
  create: (site: (typeof featuredProviderSites)[number]) => T,
) {
  return {
    original: originalSites.map(create),
    appended: additionalSites.map(create),
  };
}

export function getFeaturedProviderPriority(preset: {
  websiteUrl?: string;
}): number {
  const websiteUrl = preset.websiteUrl?.replace(/\/+$/, "");
  return featuredProviderSites.findIndex(
    (site) => site.preset.websiteUrl === websiteUrl,
  );
}
