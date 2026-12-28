import { PACKAGE_ESTIMATES, type PackageName } from "./studio-content";
import { salePrice, type PriceRange } from "./site-control/core";

export const PACKAGE_CURRENCIES = [
  { code: "INR", label: "Indian rupee", locale: "en-IN" },
  { code: "USD", label: "US dollar", locale: "en-US" },
  { code: "EUR", label: "Euro", locale: "en-IE" },
  { code: "GBP", label: "British pound", locale: "en-GB" },
  { code: "CAD", label: "Canadian dollar", locale: "en-CA" },
  { code: "AUD", label: "Australian dollar", locale: "en-AU" },
  { code: "AED", label: "UAE dirham", locale: "en" },
  { code: "SGD", label: "Singapore dollar", locale: "en-SG" },
  { code: "NZD", label: "New Zealand dollar", locale: "en-NZ" },
] as const;
export type PackageCurrency = (typeof PACKAGE_CURRENCIES)[number]["code"];
export type PackageRates = Record<
  PackageCurrency,
  { rate: number; date: string }
>;

// Verified reference rates per INR, retained if a live refresh is unavailable.
// Source: https://api.frankfurter.dev/v2/rates?base=INR&date=2026-12-18
export const PACKAGE_RATE_SNAPSHOT: PackageRates = {
  INR: { rate: 1, date: "2026-12-18" },
  USD: { rate: 0.010846, date: "2026-12-18" },
  EUR: { rate: 0.010126, date: "2026-12-18" },
  GBP: { rate: 0.0084762, date: "2026-12-18" },
  CAD: { rate: 0.015663, date: "2026-12-18" },
  AUD: { rate: 0.016841, date: "2026-12-18" },
  AED: { rate: 0.039831, date: "2026-12-18" },
  SGD: { rate: 0.014118, date: "2026-12-18" },
  NZD: { rate: 0.020286, date: "2026-12-18" },
};
export const PACKAGE_RATES_URL =
  "https://api.frankfurter.dev/v2/rates?base=INR&quotes=USD,EUR,GBP,CAD,AUD,AED,SGD,NZD";

export function readPackageRates(data: unknown): PackageRates {
  const rates = { ...PACKAGE_RATE_SNAPSHOT };
  if (!Array.isArray(data)) return rates;
  for (const row of data) {
    if (
      !row ||
      typeof row !== "object" ||
      row.base !== "INR" ||
      row.quote === "INR"
    )
      continue;
    if (!PACKAGE_CURRENCIES.some((currency) => currency.code === row.quote))
      continue;
    if (
      typeof row.rate !== "number" ||
      !Number.isFinite(row.rate) ||
      row.rate <= 0
    )
      continue;
    if (typeof row.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(row.date))
      continue;
    if (row.date > new Date().toISOString().slice(0, 10)) continue;
    const parsed = new Date(`${row.date}T00:00:00Z`);
    if (
      !Number.isFinite(parsed.getTime()) ||
      parsed.toISOString().slice(0, 10) !== row.date
    )
      continue;
    rates[row.quote as PackageCurrency] = { rate: row.rate, date: row.date };
  }
  return rates;
}

export function packageEstimate(
  name: PackageName,
  currency: PackageCurrency,
  rates: PackageRates,
  options?: { base?: PriceRange; discount?: number },
) {
  const original = options?.base ?? PACKAGE_ESTIMATES[name];
  const base = salePrice(original, options?.discount ?? 0);
  const multiplier = currency === "INR" ? 1 : 2;
  const { rate, date } = rates[currency];
  const locale = PACKAGE_CURRENCIES.find(
    (item) => item.code === currency,
  )!.locale;
  const format = new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  });
  const min = Math.round(base.min * multiplier * rate);
  const max = Math.round(base.max * multiplier * rate);
  return {
    min: format.format(min),
    max: format.format(max),
    originalMin: format.format(Math.round(original.min * multiplier * rate)),
    originalMax: format.format(Math.round(original.max * multiplier * rate)),
    date,
    note:
      currency === "INR"
        ? "India project estimate · One-time build"
        : "International project estimate · Approximate conversion",
  };
}
