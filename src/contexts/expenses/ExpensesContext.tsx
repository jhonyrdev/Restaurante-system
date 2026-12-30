import { createContext } from "react";
import type { Expense } from "../../types/expense";

interface ExpensesContextValue {
  expenses: Expense[];
  addExpense: (expense: Omit<Expense, "id" | "timestamp">) => void;
  updateExpense: (id: string, expense: Partial<Expense>) => void;
  deleteExpense: (id: string) => void;
  getTotalExpenses: () => number;
}

export const ExpensesContext = createContext<ExpensesContextValue | undefined>(
  undefined,
);
