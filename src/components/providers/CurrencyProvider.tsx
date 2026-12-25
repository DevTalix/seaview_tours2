"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { CurrencyCode } from "@/config/site";
import { SITE_CONFIG } from "@/config/site";

type CurrencyContextType = {
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  usdToUgxRate: number;
};

const CurrencyContext = createContext<CurrencyContextType | undefined>(
  undefined
);

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>("USD");
  const [usdToUgxRate] = useState<number>(SITE_CONFIG.defaultUsdToUgxRate);

  useEffect(() => {
    const saved = window.localStorage.getItem("seaview-currency");
    if (saved === "USD" || saved === "UGX") {
      setCurrencyState(saved);
    }
  }, []);

  const setCurrency = (c: CurrencyCode) => {
    setCurrencyState(c);
    window.localStorage.setItem("seaview-currency", c);
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, usdToUgxRate }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error("useCurrency must be used inside CurrencyProvider");
  }
  return ctx;
}