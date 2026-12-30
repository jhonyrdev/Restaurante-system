import { useState, useEffect, type ReactNode } from "react";
import { CurrencyContext, type CurrencyType } from "./CurrencyContext";

interface CurrencyProviderProps {
  children: ReactNode;
}

const CURRENCY_SYMBOLS: Record<CurrencyType, string> = {
  USD: "$",
  EUR: "€",
  PE: "S/",
};

export const CurrencyProvider = ({ children }: CurrencyProviderProps) => {
  const [currency, setCurrency] = useState<CurrencyType>(() => {
    const saved = localStorage.getItem("currency");
    return (saved as CurrencyType) || "PE";
  });

  useEffect(() => {
    localStorage.setItem("currency", currency);
  }, [currency]);

  const getCurrencySymbol = () => {
    return CURRENCY_SYMBOLS[currency];
  };

  return (
    <CurrencyContext.Provider
      value={{ currency, setCurrency, getCurrencySymbol }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};
