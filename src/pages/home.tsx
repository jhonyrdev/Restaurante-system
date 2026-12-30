import { IoReceipt, IoFastFood } from "react-icons/io5";
import { IoMdTrendingDown } from "react-icons/io";
import { FaCashRegister, FaMoneyBill } from "react-icons/fa";
import { FaMoneyBillTrendUp } from "react-icons/fa6";
import { BsFillClipboard2PlusFill } from "react-icons/bs";

import { MetricCard, ActionCard, TableCard } from "../components/Cards";
import { useCurrency } from "../contexts/currency";
import { useTables } from "../contexts/tables";
import { useSales } from "../contexts/sales";
import { useExpenses } from "../contexts/expenses";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Modal, CloseDayModal } from "../components/commons";

const Home = () => {
  const { getCurrencySymbol } = useCurrency();
  const { tables } = useTables();
  const { sales, getTotalSales, getSalesByType } = useSales();
  const { getTotalExpenses } = useExpenses();
  const Navigate = useNavigate();
  const [isCloseDayModalOpen, setIsCloseDayModalOpen] = useState(false);
  // Estado de ejemplo - puedes conectar esto con tu estado global
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const salesData = getSalesByType();
  const salesByType = [
    { type: "Dine-in", amount: salesData.dineIn },
    { type: "Takeaway", amount: salesData.takeaway },
  ];

  const tableStatusCount = {
    available: tables.filter((t) => t.status === "available").length,
    occupied: tables.filter((t) => t.status === "occupied").length,
  };

  const totalSales = getTotalSales();
  const totalExpenses = getTotalExpenses();
  const netTotal = totalSales - totalExpenses;

  const handleCloseDay = () => {
    setIsCloseDayModalOpen(true);
  };

  const handleConfirmCloseDay = () => {
    console.log("Day closed successfully");
    setIsCloseDayModalOpen(false);
  };

  const handleNewSale = () => {
    Navigate("/sales");
  };

  const handleNewExpense = () => {
    Navigate("/expenses");
  };

  const handleProducts = () => {
    Navigate("/products");
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-1">
            Dashboard
          </h1>
          <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
            <span>{currentDate}</span>
          </div>
        </div>
        <button
          onClick={handleCloseDay}
          className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition-colors shadow-md"
        >
          <FaCashRegister className="w-5 h-5" />
          Close Day
        </button>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard
          title="Total Sales"
          value={`${getCurrencySymbol()}${totalSales.toFixed(2)}`}
          subtitle={`${sales.length} orders`}
          icon={FaMoneyBill}
          iconBgColor="bg-orange-100"
        />
        <MetricCard
          title="Total Expenses"
          value={`${getCurrencySymbol()}${totalExpenses.toFixed(2)}`}
          icon={IoMdTrendingDown}
          iconBgColor="bg-orange-100"
        />
        <MetricCard
          title="Net Total"
          value={`${getCurrencySymbol()}${netTotal.toFixed(2)}`}
          icon={FaMoneyBillTrendUp}
          iconBgColor="bg-orange-100"
          trend={netTotal >= 0 ? "up" : "down"}
        />
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-bold text-[var(--text-primary)] mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <ActionCard
            title="New Sale"
            subtitle="Register order"
            icon={BsFillClipboard2PlusFill}
            onClick={handleNewSale}
          />
          <ActionCard
            title="New Expense"
            subtitle="Log expense"
            icon={IoReceipt}
            onClick={handleNewExpense}
          />
          <ActionCard
            title="Products"
            subtitle="Manage menus"
            icon={IoFastFood}
            onClick={handleProducts}
          />
        </div>
      </div>

      {/* Table Status */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-[var(--text-primary)]">
            Table Status
          </h2>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-green-500"></span>
              <span className="text-[var(--text-secondary)]">
                {tableStatusCount.available} Available
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-orange-500"></span>
              <span className="text-[var(--text-secondary)]">
                {tableStatusCount.occupied} Occupied
              </span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {tables.map((table) => (
            <TableCard
              key={table.id}
              tableNumber={table.id}
              capacity={table.seats}
              status={table.status}
            />
          ))}
        </div>
      </div>

      {/* Bottom Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Sales by Type */}
        <div className="bg-[var(--card-bg)] rounded-lg p-6 border border-[var(--border-color)]">
          <h3 className="text-lg font-bold text-[var(--text-primary)] mb-4">
            Sales by Type
          </h3>
          <div className="space-y-3">
            {salesByType.map((sale) => (
              <div
                key={sale.type}
                className="flex items-center justify-between"
              >
                <span className="text-[var(--text-secondary)]">
                  {sale.type}
                </span>
                <span className="font-semibold text-[var(--text-primary)]">
                  {getCurrencySymbol()}
                  {sale.amount.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-[var(--card-bg)] rounded-lg p-6 border border-[var(--border-color)]">
          <h3 className="text-lg font-bold text-[var(--text-primary)] mb-4">
            Top Products
          </h3>
          <div className="flex items-center justify-center h-24">
            <span className="text-[var(--text-secondary)]">
              No sales yet today
            </span>
          </div>
        </div>
      </div>

      {/* Close Day Modal */}
      <Modal
        isOpen={isCloseDayModalOpen}
        title="Close Day"
        onClose={() => setIsCloseDayModalOpen(false)}
        size="md"
        showCloseButton={true}
        closeOnOverlayClick={false}
      >
        <CloseDayModal
          onClose={() => setIsCloseDayModalOpen(false)}
          onConfirm={handleConfirmCloseDay}
          totalSales={totalSales}
          totalExpenses={totalExpenses}
          getCurrencySymbol={getCurrencySymbol}
        />
      </Modal>
    </div>
  );
};

export default Home;
