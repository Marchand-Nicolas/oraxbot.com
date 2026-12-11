import type { LanguageCode } from "./types";

/**
 * Language codes supported by the public site.
 * English lives at the root, others under their own subdirectory.
 */
export const SUPPORTED_LANGS: readonly LanguageCode[] = ["en", "es", "fr"];

export const DEFAULT_LANG: LanguageCode = "en";
export const LANGUAGE_COOKIE = "orax_lang";

/** Matches a BCP-47 tag (e.g. `fr-FR`) against the supported languages. */
export function matchLanguage(
  tag: string | null | undefined,
): LanguageCode | null {
  if (!tag) return null;
  const base = tag.split("-")[0]?.toLowerCase();
  return SUPPORTED_LANGS.includes(base as LanguageCode)
    ? (base as LanguageCode)
    : null;
}

/**
 * Parse the Accept-Language header and return the best matching language
 * code from `SUPPORTED_LANGS`, or `null` if none match.
 *
 * Example: "fr-FR,fr;q=0.9,en-US;q=0.8" → "fr"
 */
export function detectLanguageFromAcceptLanguage(
  header: string | null | undefined,
): LanguageCode | null {
  if (!header) return null;

  const parsed = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const qParam = params.find((p) => p.startsWith("q="));
      const q = qParam ? parseFloat(qParam.slice(2)) : 1;
      return { tag, q: Number.isNaN(q) ? 0 : q };
    })
    .filter((entry) => entry.tag)
    .sort((a, b) => b.q - a.q);

  for (const { tag } of parsed) {
    const match = matchLanguage(tag);
    if (match) return match;
  }
  return null;
}

/**
 * Resolve the visitor's language: an explicit cookie choice wins, then
 * the Accept-Language header, then the default language.
 */
export function resolveLanguage(
  cookieLang: string | null | undefined,
  acceptLanguage: string | null | undefined,
): LanguageCode {
  return (
    matchLanguage(cookieLang) ??
    detectLanguageFromAcceptLanguage(acceptLanguage) ??
    DEFAULT_LANG
  );
}
