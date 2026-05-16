import { ui, defaultLang, locales, type Locale, type UIKey } from "./ui";

export function getLangFromUrl(url: URL): Locale {
  const [, maybeLang] = url.pathname.split("/");
  if ((locales as readonly string[]).includes(maybeLang)) {
    return maybeLang as Locale;
  }
  return defaultLang;
}

export function useTranslations(lang: Locale) {
  return function t(key: UIKey): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

/**
 * Build the mirror path in the target locale, preserving subpath + hash.
 * Example: localizedPath(new URL("https://x.dev/es/#proyectos"), "en") -> "/en/#proyectos"
 */
export function localizedPath(currentUrl: URL, targetLang: Locale): string {
  const segments = currentUrl.pathname.split("/").filter(Boolean);
  if (segments.length > 0 && (locales as readonly string[]).includes(segments[0])) {
    segments[0] = targetLang;
  } else {
    segments.unshift(targetLang);
  }
  const path = "/" + segments.join("/") + (currentUrl.pathname.endsWith("/") ? "/" : "");
  return path + (currentUrl.hash ?? "");
}
