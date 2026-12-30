import { useState, useMemo } from "react";
import {
  IoChevronBack,
  IoChevronForward,
  IoCash,
  IoReceipt,
  IoTrendingUp,
  IoBagHandleOutline,
} from "react-icons/io5";
import { GoPackage } from "react-icons/go";
import { FaRegUser } from "react-icons/fa";

import { useCurrency } from "../contexts/currency";
import { useSales } from "../contexts/sales";
import { useExpenses } from "../contexts/expenses";

const History = () => {
  const { getCurrencySymbol } = useCurrency();
  const { sales } = useSales();
  const { expenses } = useExpenses();
  const [view, setView] = useState<"daily" | "weekly">("daily");
  const [selectedDate, setSelectedDate] = useState(new Date());
  const isDaily = view === "daily";

  // Helper: verificar si dos fechas son el mismo día
  const isSameDay = (date1: Date, date2: Date) => {
    return (
      date1.getFullYear() === date2.getFullYear() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getDate() === date2.getDate()
    );
  };

  // Filtrar ventas del día seleccionado
  const dailySales = useMemo(() => {
    return sales.filter((sale) =>
      isSameDay(new Date(sale.createdAt), selectedDate),
    );
  }, [sales, selectedDate]);

  // Filtrar gastos del día seleccionado
  const dailyExpenses = useMemo(() => {
    return expenses.filter((expense) =>
      isSameDay(new Date(expense.timestamp), selectedDate),
    );
  }, [expenses, selectedDate]);

  // Calcular totales diarios
  const dailyTotals = useMemo(() => {
    const totalSales = dailySales.reduce((sum, sale) => sum + sale.total, 0);
    const totalExpenses = dailyExpenses.reduce(
      (sum, expense) => sum + expense.amount,
      0,
    );
    return {
      sales: totalSales,
      expenses: totalExpenses,
      net: totalSales - totalExpenses,
      orders: dailySales.length,
    };
  }, [dailySales, dailyExpenses]);

  // Ventas por tipo (dine-in/takeaway) del día
  const dailySalesByType = useMemo(() => {
    const dineIn = dailySales
      .filter((sale) => sale.type === "dine-in")
      .reduce((sum, sale) => sum + sale.total, 0);
    const takeaway = dailySales
      .filter((sale) => sale.type === "takeaway")
      .reduce((sum, sale) => sum + sale.total, 0);
    return { dineIn, takeaway, total: dineIn + takeaway };
  }, [dailySales]);

  // Desglose de productos del día
  const productBreakdown = useMemo(() => {
    const breakdown = new Map<
      string,
      { name: string; quantity: number; total: number }
    >();

    dailySales.forEach((sale) => {
      sale.items.forEach((item) => {
        const existing = breakdown.get(item.productName);
        if (existing) {
          existing.quantity += item.quantity;
          existing.total += item.totalPrice;
        } else {
          breakdown.set(item.productName, {
            name: item.productName,
            quantity: item.quantity,
            total: item.totalPrice,
          });
        }
      });
    });

    return Array.from(breakdown.values()).sort((a, b) => b.total - a.total);
  }, [dailySales]);

  // Últimos 7 días para vista semanal
  const last7Days = useMemo(() => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);

      const daySales = sales.filter((sale) =>
        isSameDay(new Date(sale.createdAt), date),
      );
      const dayExpenses = expenses.filter((expense) =>
        isSameDay(new Date(expense.timestamp), date),
      );

      const totalSales = daySales.reduce((sum, sale) => sum + sale.total, 0);
      const totalExpenses = dayExpenses.reduce(
        (sum, expense) => sum + expense.amount,
        0,
      );

      days.push({
        day: date.toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
        }),
        date: date,
        orders: daySales.length,
        total: totalSales,
        expenses: totalExpenses,
        net: totalSales - totalExpenses,
      });
    }
    return days;
  }, [sales, expenses]);

  // Totales semanales
  const weeklyTotals = useMemo(() => {
    return {
      sales: last7Days.reduce((sum, day) => sum + day.total, 0),
      expenses: last7Days.reduce((sum, day) => sum + day.expenses, 0),
      net: last7Days.reduce((sum, day) => sum + day.net, 0),
      orders: last7Days.reduce((sum, day) => sum + day.orders, 0),
    };
  }, [last7Days]);

  // Navegación de fechas
  const handlePreviousDay = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() - 1);
    setSelectedDate(newDate);
  };

  const handleNextDay = () => {
    const today = new Date();
    const nextDate = new Date(selectedDate);
    nextDate.setDate(nextDate.getDate() + 1);

    // No permitir fechas futuras
    if (nextDate <= today) {
      setSelectedDate(nextDate);
    }
  };

  // Formatear fecha actual
  const currentDate = selectedDate.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  const isToday = isSameDay(selectedDate, new Date());

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-6 mb-3">
            <button
              onClick={() => setView("daily")}
              className={
                isDaily
                  ? "px-1 pb-2 text-sm font-semibold text-[var(--text-primary)] border-b-2 border-orange-600"
                  : "px-1 pb-2 text-sm font-semibold text-[var(--text-secondary)] border-b-2 border-transparent hover:text-[var(--text-primary)]"
              }
            >
              Daily
            </button>
            <button
              onClick={() => setView("weekly")}
              className={
                !isDaily
                  ? "px-1 pb-2 text-sm font-semibold text-[var(--text-primary)] border-b-2 border-orange-600"
                  : "px-1 pb-2 text-sm font-semibold text-[var(--text-secondary)] border-b-2 border-transparent hover:text-[var(--text-primary)]"
              }
            >
              Weekly
            </button>
          </div>
          <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-1">
            {isDaily ? "History Daily" : "History Weekly"}
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            View past performance and correct errors
          </p>
        </div>
      </div>

      {isDaily ? (
        <>
          <div className="bg-[var(--card-bg)] rounded-xl border border-[var(--border-color)] p-4">
            <div className="flex items-center justify-between">
              <button
                onClick={handlePreviousDay}
                className="p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                <IoChevronBack className="w-5 h-5" />
              </button>
              <div className="text-center">
                <p className="font-semibold text-[var(--text-primary)]">
                  {currentDate}
                </p>
                {isToday && (
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs bg-orange-100 text-orange-600 mt-1">
                    Today
                  </span>
                )}
              </div>
              <button
                onClick={handleNextDay}
                disabled={isToday}
                className={`p-2 transition-colors ${
                  isToday
                    ? "text-gray-300 cursor-not-allowed"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <IoChevronForward className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[var(--card-bg)] rounded-xl border border-[var(--border-color)] p-5">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-[var(--text-secondary)]">
                  Total Sales
                </p>
                <IoCash className="w-5 h-5 text-orange-600" />
              </div>
              <p className="text-2xl font-bold text-[var(--text-primary)]">
                {getCurrencySymbol()}
                {dailyTotals.sales.toFixed(2)}
              </p>
              <p className="text-xs text-[var(--text-secondary)]">
                {dailyTotals.orders} orders
              </p>
            </div>
            <div className="bg-[var(--card-bg)] rounded-xl border border-[var(--border-color)] p-5">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-[var(--text-secondary)]">
                  Total Expenses
                </p>
                <IoReceipt className="w-5 h-5 text-orange-600" />
              </div>
              <p className="text-2xl font-bold text-[var(--text-primary)]">
                {getCurrencySymbol()}
                {dailyTotals.expenses.toFixed(2)}
              </p>
            </div>
            <div className="bg-[var(--card-bg)] rounded-xl border border-[var(--border-color)] p-5">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-[var(--text-secondary)]">
                  Net Total
                </p>
                <IoTrendingUp
                  className={`w-5 h-5 ${dailyTotals.net >= 0 ? "text-green-600" : "text-red-600"}`}
                />
              </div>
              <p
                className={`text-2xl font-bold ${dailyTotals.net >= 0 ? "text-green-600" : "text-red-600"}`}
              >
                {getCurrencySymbol()}
                {dailyTotals.net.toFixed(2)}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[var(--card-bg)] rounded-xl border border-[var(--border-color)] p-5">
              <div className="flex items-center gap-2 mb-4">
                <IoBagHandleOutline className="w-5 h-5 text-[var(--text-primary)]" />
                <h3 className="font-semibold text-[var(--text-primary)]">
                  Sales by Type
                </h3>
              </div>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <div className="flex items-center gap-2 text-[var(--text-primary)]">
                      <FaRegUser className="w-4 h-4 text-orange-600" />
                      Dine-in
                    </div>
                    <span className="font-semibold text-[var(--text-primary)]">
                      {getCurrencySymbol()}
                      {dailySalesByType.dineIn.toFixed(2)}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[var(--bg-secondary)] overflow-hidden">
                    <div
                      className="h-full bg-orange-500 transition-all"
                      style={{
                        width:
                          dailySalesByType.total > 0
                            ? `${(dailySalesByType.dineIn / dailySalesByType.total) * 100}%`
                            : "0%",
                      }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <div className="flex items-center gap-2 text-[var(--text-primary)]">
                      <IoBagHandleOutline className="w-4 h-4 text-green-600" />
                      Takeaway
                    </div>
                    <span className="font-semibold text-[var(--text-primary)]">
                      {getCurrencySymbol()}
                      {dailySalesByType.takeaway.toFixed(2)}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[var(--bg-secondary)] overflow-hidden">
                    <div
                      className="h-full bg-green-500 transition-all"
                      style={{
                        width:
                          dailySalesByType.total > 0
                            ? `${(dailySalesByType.takeaway / dailySalesByType.total) * 100}%`
                            : "0%",
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[var(--card-bg)] rounded-xl border border-[var(--border-color)] p-5">
              <div className="flex items-center gap-2 mb-4">
                <GoPackage className="w-5 h-5 text-[var(--text-primary)]" />
                <h3 className="font-semibold text-[var(--text-primary)]">
                  Product Breakdown
                </h3>
              </div>
              {productBreakdown.length === 0 ? (
                <div className="flex items-center justify-center min-h-[140px]">
                  <span className="text-sm text-[var(--text-secondary)]">
                    No product sales this day
                  </span>
                </div>
              ) : (
                <div className="space-y-3 max-h-[200px] overflow-y-auto">
                  {productBreakdown.slice(0, 5).map((product, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between text-sm"
                    >
                      <div className="flex-1">
                        <p className="font-medium text-[var(--text-primary)]">
                          {product.name}
                        </p>
                        <p className="text-xs text-[var(--text-secondary)]">
                          {product.quantity} units
                        </p>
                      </div>
                      <span className="font-semibold text-[var(--text-primary)]">
                        {getCurrencySymbol()}
                        {product.total.toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[var(--card-bg)] rounded-xl border border-[var(--border-color)] p-5">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-[var(--text-secondary)]">
                  Weekly Sales
                </p>
                <IoCash className="w-5 h-5 text-orange-600" />
              </div>
              <p className="text-2xl font-bold text-[var(--text-primary)]">
                {getCurrencySymbol()}
                {weeklyTotals.sales.toFixed(2)}
              </p>
              <p className="text-xs text-[var(--text-secondary)]">
                {weeklyTotals.orders} total orders
              </p>
            </div>
            <div className="bg-[var(--card-bg)] rounded-xl border border-[var(--border-color)] p-5">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-[var(--text-secondary)]">
                  Weekly Expenses
                </p>
                <IoReceipt className="w-5 h-5 text-orange-600" />
              </div>
              <p className="text-2xl font-bold text-[var(--text-primary)]">
                {getCurrencySymbol()}
                {weeklyTotals.expenses.toFixed(2)}
              </p>
            </div>
            <div className="bg-[var(--card-bg)] rounded-xl border border-[var(--border-color)] p-5">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-[var(--text-secondary)]">
                  Weekly Net
                </p>
                <IoTrendingUp
                  className={`w-5 h-5 ${weeklyTotals.net >= 0 ? "text-green-600" : "text-red-600"}`}
                />
              </div>
              <p
                className={`text-2xl font-bold ${weeklyTotals.net >= 0 ? "text-green-600" : "text-red-600"}`}
              >
                {getCurrencySymbol()}
                {weeklyTotals.net.toFixed(2)}
              </p>
            </div>
          </div>

          <div className="bg-[var(--card-bg)] rounded-xl border border-[var(--border-color)] overflow-hidden">
            <div className="px-5 py-4 border-b border-[var(--border-color)]">
              <h3 className="font-semibold text-[var(--text-primary)]">
                Last 7 Days
              </h3>
            </div>
            <div className="divide-y divide-[var(--border-color)]">
              {last7Days.map((day, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between px-5 py-4 hover:bg-[var(--bg-secondary)] transition-colors"
                >
                  <div>
                    <p className="font-semibold text-[var(--text-primary)]">
                      {day.day}
                    </p>
                    <p className="text-sm text-[var(--text-secondary)]">
                      {day.orders} orders
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-orange-600">
                      {getCurrencySymbol()}
                      {day.total.toFixed(2)}
                    </p>
                    <p
                      className={`text-sm font-medium ${day.net >= 0 ? "text-green-600" : "text-red-600"}`}
                    >
                      Net: {getCurrencySymbol()}
                      {day.net.toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default History;
