// These sites list GPT-6.3 Astra in /api/pricing. MX-AI and NOVA AI
// advertise Chat Completions only for this model.
export const featuredGptModel = {
  id: "gpt-6.3-astra",
  name: "GPT-6.3 Astra",
} as const;

// Names and logos verified against each site's public /api/status.
// API addresses use the website domains explicitly requested by the user.
// API roots omit /v1; adapters that need a versioned base add it explicitly.
const originalSites = [
  {
    key: "token-ai",
    gptApiFormat: "openai_responses" as const,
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
    gptApiFormat: "openai_chat" as const,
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
    gptApiFormat: "openai_responses" as const,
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

const novaAi = {
  key: "nova-ai",
  gptApiFormat: "openai_chat" as const,
  apiBaseUrl: "https://aitk.lol",
  geminiModel: "gemini-3.8-flash",
  preset: {
    name: "NOVA AI",
    websiteUrl: "https://aitk.lol",
    category: "third_party" as const,
    icon: "nova-ai",
  },
};

export const featuredProviderSites = [
  ...originalSites,
  ...additionalSites,
  novaAi,
];

// Selection IDs are array indices. Keep each batch in its original slot,
// even when later upstream additions separate the pinned sites.
export function mapFeaturedPresets<T>(
  create: (site: (typeof featuredProviderSites)[number]) => T,
) {
  return {
    original: originalSites.map(create),
    appended: additionalSites.map(create),
    novaAi: create(novaAi),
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
