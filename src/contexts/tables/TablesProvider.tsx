import { useState } from "react";
import type { ReactNode } from "react";
import { TablesContext } from "./TablesContext";
import type { Table } from "../../types/order";

interface TablesProviderProps {
  children: ReactNode;
}

// Función para generar mesas dinámicamente
const generateTables = (count: number): Table[] => {
  return Array.from({ length: count }, (_, index) => ({
    id: index + 1,
    name: `Table ${index + 1}`,
    seats: index % 2 === 0 ? 2 : 3, // Alterna entre 2 y 3 asientos
    status: "available" as const,
  }));
};

export const TablesProvider = ({ children }: TablesProviderProps) => {
  const [tablesCount, setTablesCountState] = useState<number>(() => {
    const saved = localStorage.getItem("tablesCount");
    return saved ? Number(saved) : 3; // Por defecto 3 mesas
  });

  const [tables, setTables] = useState<Table[]>(() => {
    const savedTables = localStorage.getItem("tables");
    if (savedTables) {
      return JSON.parse(savedTables);
    }
    return generateTables(3); // Por defecto 3 mesas
  });

  // Función para actualizar el número de mesas
  const setTablesCount = (count: number) => {
    const newTables = generateTables(count);

    // Mantener el estado de las mesas existentes
    setTables((prevTables) => {
      const updatedTables = newTables.map((newTable) => {
        const existingTable = prevTables.find((t) => t.id === newTable.id);
        return existingTable || newTable;
      });
      localStorage.setItem("tables", JSON.stringify(updatedTables));
      return updatedTables;
    });

    setTablesCountState(count);
    localStorage.setItem("tablesCount", String(count));
  };

  // Función para actualizar el estado de una mesa
  const updateTableStatus = (
    tableId: number,
    status: "available" | "occupied",
  ) => {
    setTables((prev) => {
      const updated = prev.map((table) =>
        table.id === tableId ? { ...table, status } : table,
      );
      localStorage.setItem("tables", JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <TablesContext.Provider
      value={{ tables, tablesCount, setTablesCount, updateTableStatus }}
    >
      {children}
    </TablesContext.Provider>
  );
};
