import type { ProviderMeta } from "@/types";

export function withProviderLogo(
  meta: ProviderMeta | undefined,
  iconUrl: string | undefined,
): ProviderMeta | undefined {
  if (iconUrl) return { ...meta, iconUrl };
  if (!meta?.iconUrl) return meta;
  const next = { ...meta };
  delete next.iconUrl;
  return next;
}
