import { createContext } from "react";
import type { Order } from "../../types/order";

interface SalesContextValue {
  sales: Order[];
  addSale: (sale: Omit<Order, "id" | "createdAt" | "status" | "paid">) => void;
  updateSale: (id: string, sale: Partial<Order>) => void;
  deleteSale: (id: string) => void;
  confirmPayment: (id: string) => void;
  getTotalSales: () => number;
  getSalesToday: () => Order[];
  getSalesByType: () => { dineIn: number; takeaway: number };
}

export const SalesContext = createContext<SalesContextValue | undefined>(
  undefined,
);
