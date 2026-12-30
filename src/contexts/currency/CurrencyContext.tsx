import { createContext } from "react";

export type CurrencyType = "USD" | "EUR" | "PE";

export interface CurrencyContextType {
  currency: CurrencyType;
  setCurrency: (currency: CurrencyType) => void;
  getCurrencySymbol: () => string;
}

export const CurrencyContext = createContext<CurrencyContextType | undefined>(
  undefined,
);
