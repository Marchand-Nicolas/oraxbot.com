import { NextRequest, NextResponse } from "next/server";
import {
  DEFAULT_LANG,
  LANGUAGE_COOKIE,
  SUPPORTED_LANGS,
  detectLanguageFromAcceptLanguage,
  matchLanguage,
} from "./utils/i18n/detect";
import type { LanguageCode } from "./utils/i18n/types";

const COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year

/**
 * Public pages that exist in every supported language. Adding a path here
 * automatically gets language detection + a `/fr` and `/es` alias.
 */
const LOCALIZED_PATHS = [
  "/",
  "/pricing",
  "/login",
  "/explore",
  "/leaderboard",
  "/blog/discord-auto-translation-free",
] as const;

/**
 * Returns `true` if the request path already carries a language prefix
 * (e.g. `/fr/...` or `/es/...`).
 */
function hasLocalePrefix(pathname: string): boolean {
  return SUPPORTED_LANGS.some(
    (lang) => pathname === `/${lang}` || pathname.startsWith(`/${lang}/`),
  );
}

/**
 * Builds a localized URL for a given language code.
 * English stays at the root, others are placed under their subdirectory.
 */
function localizedUrl(lang: LanguageCode, original: URL): URL {
  if (lang === DEFAULT_LANG) {
    return new URL(original.pathname, original);
  }
  return new URL(`/${lang}${original.pathname}`, original);
}

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // Path already carries a locale — never redirect, the user chose it.
  if (hasLocalePrefix(pathname)) {
    return NextResponse.next();
  }

  // Only act on paths that have a localized version.
  if (!(LOCALIZED_PATHS as readonly string[]).includes(pathname)) {
    return NextResponse.next();
  }

  // Cookie preference takes precedence over the Accept-Language header.
  const cookieLang = request.cookies.get(LANGUAGE_COOKIE)?.value;
  const detected =
    matchLanguage(cookieLang) ??
    detectLanguageFromAcceptLanguage(request.headers.get("accept-language"));

  // No preference or already on the default locale — do nothing.
  if (!detected || detected === DEFAULT_LANG) {
    return NextResponse.next();
  }

  const target = localizedUrl(detected, request.nextUrl);
  target.search = search;

  const response = NextResponse.redirect(target, 302);
  response.cookies.set(LANGUAGE_COOKIE, detected, {
    maxAge: COOKIE_MAX_AGE,
    path: "/",
    sameSite: "lax",
  });
  return response;
}

/**
 * Run the middleware only on localized public pages, excluding static
 * assets, API routes and Next.js internals.
 */
export const config = {
  matcher: [
    "/",
    "/pricing",
    "/login",
    "/explore",
    "/leaderboard",
    "/blog/discord-auto-translation-free",
  ],
};
