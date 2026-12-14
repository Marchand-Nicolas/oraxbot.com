import config from "./config.json";
import type { LanguageCode } from "./i18n";

const EUROPEAN_COUNTRY_CODES = new Set([
  "AD",
  "AL",
  "AM",
  "AT",
  "AX",
  "AZ",
  "BA",
  "BE",
  "BG",
  "BY",
  "CH",
  "CY",
  "CZ",
  "DE",
  "DK",
  "EE",
  "ES",
  "FI",
  "FO",
  "FR",
  "GB",
  "GE",
  "GG",
  "GI",
  "GR",
  "HR",
  "HU",
  "IE",
  "IM",
  "IS",
  "IT",
  "JE",
  "KZ",
  "LI",
  "LT",
  "LU",
  "LV",
  "MC",
  "MD",
  "ME",
  "MK",
  "MT",
  "NL",
  "NO",
  "PL",
  "PT",
  "RO",
  "RS",
  "RU",
  "SE",
  "SI",
  "SK",
  "SM",
  "TR",
  "UA",
  "VA",
  "XK",
]);

const LOCALES: Record<LanguageCode, string> = {
  en: "en-US",
  es: "es-ES",
  fr: "fr-FR",
};

export type PricingRegion = "default" | "europe";
export type PricingCurrency = "eur" | "usd";

export interface OraxPlusPricing {
  monthly: string;
  lifetime: string;
  currency: PricingCurrency;
  currencySymbol: string;
  monthlyMinCents: number;
  lifetimeMinCents: number;
  monthlyMaxCents: number;
  lifetimeMaxCents: number;
  monthlyPresets: number[];
  lifetimePresets: number[];
  formatCents: (cents: number) => string;
}

const MONTHLY_MAX_CENTS = 20000;
const LIFETIME_MAX_CENTS = 50000;

export function getPricingRegion(
  country: string | string[] | undefined,
): PricingRegion {
  const countryCode = Array.isArray(country) ? country[0] : country;
  return countryCode && EUROPEAN_COUNTRY_CODES.has(countryCode.toUpperCase())
    ? "europe"
    : "default";
}

export function getOraxPlusPricing(
  region: PricingRegion,
  lang: LanguageCode,
): OraxPlusPricing {
  const isEurope = region === "europe";
  const currency: PricingCurrency = isEurope ? "eur" : "usd";
  const currencyCode = isEurope ? "EUR" : "USD";
  const currencySymbol = isEurope ? "€" : "$";
  const locale = LOCALES[lang];

  const exactFormatter = new Intl.NumberFormat(locale, {
    style: "currency",
    currency: currencyCode,
    currencyDisplay: "narrowSymbol",
  });
  const wholeFormatter = new Intl.NumberFormat(locale, {
    style: "currency",
    currency: currencyCode,
    currencyDisplay: "narrowSymbol",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

  const formatCents = (cents: number) =>
    cents % 100 === 0
      ? wholeFormatter.format(cents / 100)
      : exactFormatter.format(cents / 100);

  const monthlyMinCents = Math.round(
    (isEurope
      ? config.oraxPlusEuropeMonthlyPrice
      : config.oraxPlusMonthlyPrice) * 100,
  );
  const lifetimeMinCents = Math.round(
    (isEurope
      ? config.oraxPlusEuropeLifetimePrice
      : config.oraxPlusLifetimePrice) * 100,
  );

  const monthlyPresets = [monthlyMinCents, 300, 500, 1000];
  const lifetimePresets = isEurope
    ? [lifetimeMinCents, 2500, 4000]
    : [lifetimeMinCents, 2900, 4900];

  return {
    monthly: exactFormatter.format(monthlyMinCents / 100),
    lifetime: exactFormatter.format(lifetimeMinCents / 100),
    currency,
    currencySymbol,
    monthlyMinCents,
    lifetimeMinCents,
    monthlyMaxCents: MONTHLY_MAX_CENTS,
    lifetimeMaxCents: LIFETIME_MAX_CENTS,
    monthlyPresets,
    lifetimePresets,
    formatCents,
  };
}
