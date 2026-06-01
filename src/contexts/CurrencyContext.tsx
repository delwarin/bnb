import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Currency = "USD" | "INR";

const RATE = 83; // fallback 1 USD = 83 INR

// Curated INR prices for known USD amounts (so the bundle reads ₹499, not ₹747).
const INR_OVERRIDES: Record<number, number> = {
  2: 99,
  9: 499,
  75: 4999,
  150: 9999,
  297: 16499,
  1700: 99999,
};

type Ctx = {
  currency: Currency;
  setCurrency: (c: Currency) => void;
  symbol: string;
  /** Format a USD amount in the current currency. */
  format: (usd: number, opts?: { decimals?: number }) => string;
};

const CurrencyContext = createContext<Ctx | null>(null);

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>("USD");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("currency") as Currency | null;
      if (saved === "USD" || saved === "INR") setCurrencyState(saved);
    } catch {}
  }, []);

  const setCurrency = (c: Currency) => {
    setCurrencyState(c);
    try { localStorage.setItem("currency", c); } catch {}
  };

  const symbol = currency === "USD" ? "$" : "₹";

  const format = (usd: number, opts?: { decimals?: number }) => {
    const decimals = opts?.decimals ?? 0;
    if (currency === "USD") {
      const formatted = Number(usd.toFixed(decimals)).toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      });
      return `$${formatted}`;
    }
    const inr = INR_OVERRIDES[usd] ?? Math.round(usd * RATE);
    const formatted = inr.toLocaleString("en-IN");
    return `₹${formatted}`;
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, symbol, format }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error("useCurrency must be used within CurrencyProvider");
  return ctx;
}
