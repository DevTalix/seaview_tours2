import { SITE_CONFIG, type CurrencyCode } from "@/config/site";

export function convertPrice(
  amountUsd: number,
  currency: CurrencyCode,
  usdToUgxRate: number = SITE_CONFIG.defaultUsdToUgxRate
): number {
  if (currency === "USD") return amountUsd;
  return Math.round(amountUsd * usdToUgxRate);
}

export function formatPrice(
  amountUsd: number,
  currency: CurrencyCode,
  usdToUgxRate: number = SITE_CONFIG.defaultUsdToUgxRate
): string {
  const value = convertPrice(amountUsd, currency, usdToUgxRate);
  const formatted = new Intl.NumberFormat("en-UG", {
    maximumFractionDigits: 0,
  }).format(value);

  return currency === "USD" ? `$${formatted}` : `UGX ${formatted}`;
}