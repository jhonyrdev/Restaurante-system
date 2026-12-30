import {
  IoReceipt,
  IoAdd,
  IoTrash,
  IoCart,
  IoCafe,
  IoFlash,
  IoPeople,
  IoConstruct,
  IoMegaphone,
} from "react-icons/io5";
import { FaPencilAlt } from "react-icons/fa";
import { useCurrency } from "../contexts/currency";
import { useExpenses } from "../contexts/expenses";
import { useState } from "react";
import FormDynamic from "../components/commons/formDynamic";
import { EXPENSE_FORM_CONFIG } from "../constants/formsConfig";
import type { Expense } from "../types/expense";

const Expenses = () => {
  const { getCurrencySymbol } = useCurrency();
  const {
    expenses,
    addExpense,
    updateExpense,
    deleteExpense,
    getTotalExpenses,
  } = useExpenses();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);

  const categories = [
    "Food Supplies",
    "Beverages",
    "Utilities",
    "Staff",
    "Maintenance",
    "Marketing",
    "Other",
  ];

  const getCategoryIcon = (category: string) => {
    const iconMap: Record<
      string,
      { Icon: typeof IoReceipt; color: string; bgColor: string }
    > = {
      "Food Supplies": {
        Icon: IoCart,
        color: "text-green-600",
        bgColor: "bg-green-100",
      },
      Beverages: {
        Icon: IoCafe,
        color: "text-blue-600",
        bgColor: "bg-blue-100",
      },
      Utilities: {
        Icon: IoFlash,
        color: "text-yellow-600",
        bgColor: "bg-yellow-100",
      },
      Staff: {
        Icon: IoPeople,
        color: "text-purple-600",
        bgColor: "bg-purple-100",
      },
      Maintenance: {
        Icon: IoConstruct,
        color: "text-gray-600",
        bgColor: "bg-gray-100",
      },
      Marketing: {
        Icon: IoMegaphone,
        color: "text-red-600",
        bgColor: "bg-red-100",
      },
    };
    return iconMap[category] || iconMap["Other"];
  };

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
  };

  const handleAddExpense = () => {
    setEditingExpense(null);
    setIsModalOpen(true);
  };

  const handleEditExpense = (expense: Expense) => {
    setEditingExpense(expense);
    setIsModalOpen(true);
  };

  const handleDeleteExpense = (id: string) => {
    deleteExpense(id);
  };

  const handleSubmitExpense = (
    data: Record<string, string | number | boolean>,
  ) => {
    if (editingExpense) {
      // Edit existing expense
      updateExpense(editingExpense.id, {
        category: data.category as string,
        amount: data.amount as number,
        description: (data.description as string) || "",
      });
    } else {
      // Add new expense
      addExpense({
        category: data.category as string,
        amount: data.amount as number,
        description: (data.description as string) || "",
      });
    }
    setIsModalOpen(false);
    setEditingExpense(null);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setEditingExpense(null);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-1">
            Expenses
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            {expenses.length} expenses · Total: {getCurrencySymbol()}
            {getTotalExpenses().toFixed(2)}
          </p>
        </div>
        <button
          onClick={handleAddExpense}
          className="bg-orange-600 hover:bg-orange-700 text-white px-5 py-2.5 rounded-lg font-semibold flex items-center gap-2 transition-colors shadow-md"
        >
          <IoAdd className="w-5 h-5" />
          Add Expense
        </button>
      </div>

      <div>
        <p className="text-sm text-[var(--text-secondary)] mb-3">
          Quick add by category
        </p>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              className="px-4 py-2 rounded-full border border-[var(--border-color)] text-sm text-[var(--text-primary)] bg-[var(--card-bg)] hover:bg-[var(--bg-secondary)] transition-colors"
              type="button"
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-[var(--card-bg)] rounded-xl border border-[var(--border-color)]">
        {expenses.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center min-h-[260px] p-8">
            <div className="w-14 h-14 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center mb-4">
              <IoReceipt className="w-7 h-7" />
            </div>
            <p className="text-[var(--text-secondary)] mb-4">
              No expenses recorded today
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[var(--border-color)]">
            {expenses.map((expense) => {
              const { Icon, color, bgColor } = getCategoryIcon(
                expense.category,
              );
              return (
                <div
                  key={expense.id}
                  className="p-4 flex items-center justify-between hover:bg-[var(--bg-secondary)] transition-colors"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div
                      className={`w-12 h-12 rounded-lg ${bgColor} ${color} flex items-center justify-center flex-shrink-0`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-[var(--text-primary)] mb-0.5">
                        {expense.category}
                      </h3>
                      <p className="text-sm text-[var(--text-secondary)]">
                        {formatTime(expense.timestamp)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-semibold text-red-600">
                      -{getCurrencySymbol()}
                      {expense.amount.toFixed(2)}
                    </span>
                    <div className="flex gap-1">
                      <button
                        onClick={() => handleEditExpense(expense)}
                        className="p-2 hover:bg-[var(--bg-secondary)] rounded-lg transition-colors text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                        title="Edit expense"
                      >
                        <FaPencilAlt className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteExpense(expense.id)}
                        className="p-2 hover:bg-[var(--bg-secondary)] rounded-lg transition-colors text-[var(--text-secondary)] hover:text-red-600"
                        title="Delete expense"
                      >
                        <IoTrash className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      <FormDynamic
        config={EXPENSE_FORM_CONFIG}
        onSubmit={handleSubmitExpense}
        onCancel={handleCancel}
        isModal={true}
        isOpen={isModalOpen}
        modalTitle={editingExpense ? "Edit Expense" : "Add Expense"}
        submitButtonText={editingExpense ? "Update Expense" : "Add Expense"}
        cancelButtonText="Cancel"
        initialData={
          editingExpense
            ? {
                category: editingExpense.category,
                amount: editingExpense.amount,
                description: editingExpense.description,
              }
            : undefined
        }
      />
    </div>
  );
};

export default Expenses;
