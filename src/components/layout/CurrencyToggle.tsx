"use client";

import { useCurrency } from "@/components/providers/CurrencyProvider";

export function CurrencyToggle() {
  const { currency, setCurrency } = useCurrency();

  return (
    <div
      className="inline-flex items-center rounded-md border border-border-slate bg-white p-0.5 text-xs font-semibold"
      role="group"
      aria-label="Currency selector"
    >
      <button
        type="button"
        onClick={() => setCurrency("USD")}
        aria-pressed={currency === "USD"}
        className={`min-h-[36px] min-w-[44px] rounded px-2 transition-colors ${
          currency === "USD"
            ? "bg-brand-cyan text-white"
            : "text-deep-slate hover:bg-soft-mist"
        }`}
      >
        USD $
      </button>
      <button
        type="button"
        onClick={() => setCurrency("UGX")}
        aria-pressed={currency === "UGX"}
        className={`min-h-[36px] min-w-[44px] rounded px-2 transition-colors ${
          currency === "UGX"
            ? "bg-brand-cyan text-white"
            : "text-deep-slate hover:bg-soft-mist"
        }`}
      >
        UGX
      </button>
    </div>
  );
}