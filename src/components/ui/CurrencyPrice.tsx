"use client";

import { useCurrency } from "@/components/providers/CurrencyProvider";
import { formatPrice } from "@/lib/currency";

export function CurrencyPrice({
  amountUsd,
  className = "",
}: {
  amountUsd: number;
  className?: string;
}) {
  const { currency, usdToUgxRate } = useCurrency();
  return (
    <span className={`tabular-nums ${className}`}>
      {formatPrice(amountUsd, currency, usdToUgxRate)}
    </span>
  );
}