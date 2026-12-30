import { useState, type ReactNode } from "react";
import { SalesContext } from "./SalesContext";
import type { Order } from "../../types/order";

interface SalesProviderProps {
  children: ReactNode;
}

export const SalesProvider = ({ children }: SalesProviderProps) => {
  const [sales, setSales] = useState<Order[]>(() => {
    const saved = localStorage.getItem("sales");
    if (saved) {
      const parsed = JSON.parse(saved);
      return parsed.map((sale: Order) => ({
        ...sale,
        createdAt: new Date(sale.createdAt),
      }));
    }
    return [];
  });

  const addSale = (
    saleData: Omit<Order, "id" | "createdAt" | "status" | "paid">,
  ) => {
    const newSale: Order = {
      ...saleData,
      id: `sale-${Date.now()}`,
      createdAt: new Date(),
      status: "completed",
      paid: false,
    };

    setSales((prev) => {
      const updated = [newSale, ...prev];
      localStorage.setItem("sales", JSON.stringify(updated));
      return updated;
    });
  };

  const confirmPayment = (id: string) => {
    setSales((prev) => {
      const updated = prev.map((sale) =>
        sale.id === id ? { ...sale, paid: true } : sale,
      );
      localStorage.setItem("sales", JSON.stringify(updated));
      return updated;
    });
  };

  const updateSale = (id: string, saleData: Partial<Order>) => {
    setSales((prev) => {
      const updated = prev.map((sale) =>
        sale.id === id ? { ...sale, ...saleData } : sale,
      );
      localStorage.setItem("sales", JSON.stringify(updated));
      return updated;
    });
  };

  const deleteSale = (id: string) => {
    setSales((prev) => {
      const updated = prev.filter((sale) => sale.id !== id);
      localStorage.setItem("sales", JSON.stringify(updated));
      return updated;
    });
  };

  const getTotalSales = () => {
    const today = getSalesToday();
    return today.reduce((total, sale) => total + sale.total, 0);
  };

  const getSalesToday = () => {
    const today = new Date().toDateString();
    return sales.filter(
      (sale) => new Date(sale.createdAt).toDateString() === today,
    );
  };

  const getSalesByType = () => {
    const today = getSalesToday();
    return {
      dineIn: today
        .filter((s) => s.type === "dine-in")
        .reduce((sum, s) => sum + s.total, 0),
      takeaway: today
        .filter((s) => s.type === "takeaway")
        .reduce((sum, s) => sum + s.total, 0),
    };
  };

  return (
    <SalesContext.Provider
      value={{
        sales,
        addSale,
        updateSale,
        deleteSale,
        confirmPayment,
        getTotalSales,
        getSalesToday,
        getSalesByType,
      }}
    >
      {children}
    </SalesContext.Provider>
  );
};
