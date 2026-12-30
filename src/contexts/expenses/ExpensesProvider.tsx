import { useState, type ReactNode } from "react";
import { ExpensesContext } from "./ExpensesContext";
import type { Expense } from "../../types/expense";

interface ExpensesProviderProps {
  children: ReactNode;
}

export const ExpensesProvider = ({ children }: ExpensesProviderProps) => {
  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const saved = localStorage.getItem("expenses");
    if (saved) {
      const parsed = JSON.parse(saved);
      return parsed.map((expense: Expense) => ({
        ...expense,
        timestamp: new Date(expense.timestamp),
      }));
    }
    return [];
  });

  const addExpense = (expenseData: Omit<Expense, "id" | "timestamp">) => {
    const newExpense: Expense = {
      ...expenseData,
      id: Date.now().toString(),
      timestamp: new Date(),
    };

    setExpenses((prev) => {
      const updated = [newExpense, ...prev];
      localStorage.setItem("expenses", JSON.stringify(updated));
      return updated;
    });
  };

  const updateExpense = (id: string, expenseData: Partial<Expense>) => {
    setExpenses((prev) => {
      const updated = prev.map((expense) =>
        expense.id === id ? { ...expense, ...expenseData } : expense,
      );
      localStorage.setItem("expenses", JSON.stringify(updated));
      return updated;
    });
  };

  const deleteExpense = (id: string) => {
    setExpenses((prev) => {
      const updated = prev.filter((expense) => expense.id !== id);
      localStorage.setItem("expenses", JSON.stringify(updated));
      return updated;
    });
  };

  const getTotalExpenses = () => {
    return expenses.reduce((total, expense) => total + expense.amount, 0);
  };

  return (
    <ExpensesContext.Provider
      value={{
        expenses,
        addExpense,
        updateExpense,
        deleteExpense,
        getTotalExpenses,
      }}
    >
      {children}
    </ExpensesContext.Provider>
  );
};
