import { locales, defaultLang, type Locale } from "../i18n/ui";

export function buildCanonical(url: URL, site?: string | URL): string {
  const base = site ? new URL(site).origin : url.origin;
  return base + url.pathname;
}

export interface HreflangAlternate {
  hreflang: string;
  href: string;
}

/**
 * Given the current request URL, emit `<link rel="alternate" hreflang>` triplet
 * entries for every locale plus `x-default` pointing at the default locale.
 */
export function buildHreflangAlternates(
  url: URL,
  site?: string | URL,
): HreflangAlternate[] {
  const base = site ? new URL(site).origin : url.origin;
  const segments = url.pathname.split("/").filter(Boolean);
  const currentLocale = (locales as readonly string[]).includes(segments[0])
    ? segments.shift()
    : null;
  const rest = segments.join("/");
  const suffix = rest ? `/${rest}` : "";
  const trailing = url.pathname.endsWith("/") ? "/" : "";

  const list: HreflangAlternate[] = (locales as readonly Locale[]).map((loc) => ({
    hreflang: loc,
    href: `${base}/${loc}${suffix}${trailing}`,
  }));

  list.push({
    hreflang: "x-default",
    href: `${base}/${defaultLang}${suffix}${trailing}`,
  });

  // suppress unused var lint without affecting behavior
  void currentLocale;

  return list;
}
