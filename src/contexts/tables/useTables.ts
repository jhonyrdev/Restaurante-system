import { useContext } from "react";
import { TablesContext } from "./TablesContext";

export const useTables = () => {
  const context = useContext(TablesContext);
  if (context === undefined) {
    throw new Error("useTables must be used within a TablesProvider");
  }
  return context;
};
