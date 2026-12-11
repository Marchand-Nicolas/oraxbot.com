import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  SUPPORTED_LANGS,
  createTranslator,
  setGlobalLanguage,
  type LanguageCode,
  type TranslateFn,
} from "../utils/i18n";
import { getCookie } from "../utils/cookies";

const LANGUAGE_COOKIE = "orax_lang";
const DEFAULT_LANG: LanguageCode = "en";

interface LanguageContextValue {
  lang: LanguageCode;
  t: TranslateFn;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  t: createTranslator("en"),
});

interface LanguageProviderProps {
  lang: LanguageCode;
  children: ReactNode;
}

/**
 * Provides the active language and a bound `t()` function to every
 * descendant component via `useLanguage()`.
 *
 * Also mirrors the language into the global translator so that
 * non-React code (utility modules, popups, notification helpers) can
 * call the bare `t()` import and get the right language automatically.
 */
export function LanguageProvider({ lang, children }: LanguageProviderProps) {
  const value = useMemo<LanguageContextValue>(() => {
    setGlobalLanguage(lang);
    return { lang, t: createTranslator(lang) };
  }, [lang]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

/**
 * Consume the active language and translator from context.
 *
 * ```tsx
 * const { t, lang } = useLanguage();
 * t("nav.createGroup");  // → "Create an interserver group"
 * ```
 */
export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}

/** Matches a BCP-47 tag (e.g. `fr-FR`) against the supported languages. */
function matchLanguage(tag: string | null | undefined): LanguageCode | null {
  if (!tag) return null;
  const base = tag.split("-")[0]?.toLowerCase();
  return (SUPPORTED_LANGS as readonly string[]).includes(base ?? "")
    ? (base as LanguageCode)
    : null;
}

/**
 * Resolve the visitor's preferred language from their browser, mirroring
 * the public site: an explicit cookie choice wins, then the browser's
 * language preferences (`navigator.languages`).
 */
export function detectBrowserLanguage(): LanguageCode {
  if (typeof navigator === "undefined") return DEFAULT_LANG;

  const cookieLang = matchLanguage(getCookie(LANGUAGE_COOKIE));
  if (cookieLang) return cookieLang;

  const candidates =
    navigator.languages && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language];

  for (const candidate of candidates) {
    const match = matchLanguage(candidate);
    if (match) return match;
  }
  return DEFAULT_LANG;
}

/**
 * Returns the visitor's browser language for client-rendered screens such
 * as the dashboard, which has no localized URL to derive it from.
 */
export function useBrowserLanguage(): LanguageCode {
  const [lang, setLang] = useState<LanguageCode>(DEFAULT_LANG);

  useEffect(() => {
    setLang(detectBrowserLanguage());
  }, []);

  return lang;
}
