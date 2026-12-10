import { locales, defaultLang, type Locale } from "../i18n/ui";

export function buildCanonical(url: URL, site?: string | URL): string {
  const base = site ? new URL(site).origin : url.origin;
  return base + url.pathname;
}

/** Explicit path per locale, e.g. { es: "/es/proyectos/x/", en: "/en/projects/y/" }. */
export type LocalePaths = Partial<Record<Locale, string>>;

export interface HreflangAlternate {
  hreflang: string;
  href: string;
}

/**
 * Given the current request URL, emit `<link rel="alternate" hreflang>` triplet
 * entries for every locale plus `x-default` pointing at the default locale.
 * `paths` overrides the mirrored path for locales whose slug differs.
 */
export function buildHreflangAlternates(
  url: URL,
  site?: string | URL,
  paths?: LocalePaths,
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
    href: paths?.[loc] ? `${base}${paths[loc]}` : `${base}/${loc}${suffix}${trailing}`,
  }));

  list.push({
    hreflang: "x-default",
    href: paths?.[defaultLang]
      ? `${base}${paths[defaultLang]}`
      : `${base}/${defaultLang}${suffix}${trailing}`,
  });

  // suppress unused var lint without affecting behavior
  void currentLocale;

  return list;
}
