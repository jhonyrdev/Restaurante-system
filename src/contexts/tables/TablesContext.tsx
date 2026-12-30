import { createContext } from "react";
import type { Table } from "../../types/order";

interface TablesContextType {
  tables: Table[];
  tablesCount: number;
  setTablesCount: (count: number) => void;
  updateTableStatus: (
    tableId: number,
    status: "available" | "occupied",
  ) => void;
}

export const TablesContext = createContext<TablesContextType | undefined>(
  undefined,
);
