// Mirror the static checks in provider_logo.rs. DNS and every redirect are
// checked by the independent downloader, never by the form.
export function isValidProviderLogo(value?: string): boolean {
  if (!value) return true;
  if (
    [...value].length > 2048 ||
    /[\s\p{Cc}\\]/u.test(value) ||
    !/^https:\/\/[^/?#@]+(?:[/?#]|$)/i.test(value)
  )
    return false;
  try {
    const url = new URL(value);
    if (url.username || url.password || url.port === "0") return false;
    const host = url.hostname.replace(/\.+$/, "");
    if (host.startsWith("[")) {
      const [a, b] = host
        .slice(1, -1)
        .split(":")
        .map((part) => parseInt(part || "0", 16));
      return (
        a >= 0x2000 &&
        a < 0x4000 &&
        !(a === 0x2001 && (b < 0x200 || b === 0xdb8)) &&
        a !== 0x2002 &&
        !(a === 0x3fff && b < 0x1000)
      );
    }
    // URL canonicalizes IPv4 literals, including short and hexadecimal forms.
    if (/^\d+\.\d+\.\d+\.\d+$/.test(host)) {
      const [a, b, c] = host.split(".").map(Number);
      return !(
        a === 0 ||
        a === 10 ||
        a === 127 ||
        a >= 224 ||
        (a === 100 && b >= 64 && b <= 127) ||
        (a === 169 && b === 254) ||
        (a === 172 && b >= 16 && b <= 31) ||
        (a === 192 &&
          (b === 168 ||
            (b === 0 && (c === 0 || c === 2)) ||
            (b === 88 && c === 99))) ||
        (a === 198 && (b === 18 || b === 19 || (b === 51 && c === 100))) ||
        (a === 203 && b === 0 && c === 113)
      );
    }
    return (
      host.includes(".") &&
      !/\.(localhost|local|internal|home|lan|invalid)$/i.test(host)
    );
  } catch {
    return false;
  }
}
