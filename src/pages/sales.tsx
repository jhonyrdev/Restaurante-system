import { IoCart, IoAdd, IoCreate, IoTrash, IoCheckmark } from "react-icons/io5";
import { useState } from "react";
import { OrderFlow } from "../components/commons";
import type { OrderItem, OrderType } from "../types/order";
import { useTables } from "../contexts/tables";
import { useSales } from "../contexts/sales";

const Sale = () => {
  const [isOrderFlowOpen, setIsOrderFlowOpen] = useState(false);
  const { tables, updateTableStatus } = useTables();
  const { sales, addSale, updateSale, deleteSale, confirmPayment } = useSales();
  const [editingOrder, setEditingOrder] = useState<{
    id: string;
    tableId?: number;
    tableName?: string;
    type: OrderType;
    items: OrderItem[];
    total: number;
  } | null>(null);

  const handleNewSale = () => {
    setEditingOrder(null);
    setIsOrderFlowOpen(true);
  };

  const handleOrderComplete = (order: {
    tableId?: number;
    tableName?: string;
    type: OrderType;
    items: OrderItem[];
    total: number;
  }) => {
    addSale(order);

    // Marcar mesa como ocupada si es dine-in
    if (order.tableId) {
      updateTableStatus(order.tableId, "occupied");
    }

    setIsOrderFlowOpen(false);
  };

  const handleEditOrder = (orderId: string) => {
    const orderToEdit = sales.find((order) => order.id === orderId);
    if (orderToEdit) {
      setEditingOrder({
        id: orderToEdit.id,
        tableId: orderToEdit.tableId,
        tableName: orderToEdit.tableName,
        type: orderToEdit.type,
        items: orderToEdit.items,
        total: orderToEdit.total,
      });
      setIsOrderFlowOpen(true);
    }
  };

  const handleOrderUpdate = (order: {
    tableId?: number;
    tableName?: string;
    type: OrderType;
    items: OrderItem[];
    total: number;
  }) => {
    if (editingOrder) {
      // Actualizar orden existente
      updateSale(editingOrder.id, {
        tableId: order.tableId,
        tableName: order.tableName,
        type: order.type,
        items: order.items,
        total: order.total,
      });

      // Actualizar estado de mesas si cambió
      if (editingOrder.tableId !== order.tableId) {
        // Liberar mesa anterior si había una
        if (editingOrder.tableId) {
          updateTableStatus(editingOrder.tableId, "available");
        }
        // Ocupar nueva mesa si hay una
        if (order.tableId) {
          updateTableStatus(order.tableId, "occupied");
        }
      }
    }
    setEditingOrder(null);
    setIsOrderFlowOpen(false);
  };

  const handleDeleteOrder = (orderId: string) => {
    const orderToDelete = sales.find((order) => order.id === orderId);

    // Liberar mesa si tiene una asignada
    if (orderToDelete?.tableId) {
      updateTableStatus(orderToDelete.tableId, "available");
    }

    deleteSale(orderId);
  };

  const handleConfirmPayment = (orderId: string) => {
    const orderToPay = sales.find((order) => order.id === orderId);

    // Liberar mesa si tiene una asignada
    if (orderToPay?.tableId) {
      updateTableStatus(orderToPay.tableId, "available");
    }

    // Marcar orden como pagada
    confirmPayment(orderId);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-1">
            Sales
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            {sales.length} sales today
          </p>
        </div>
        <button
          onClick={handleNewSale}
          className="bg-orange-600 hover:bg-orange-700 text-white px-5 py-2.5 rounded-lg font-semibold flex items-center gap-2 transition-colors shadow-md"
        >
          <IoAdd className="w-5 h-5" />
          New Sale
        </button>
      </div>

      <div className="bg-[var(--card-bg)] rounded-xl border border-[var(--border-color)] p-8">
        {sales.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center min-h-[260px]">
            <div className="w-14 h-14 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center mb-4">
              <IoCart className="w-7 h-7" />
            </div>
            <p className="text-[var(--text-secondary)] mb-4">
              No sales yet today
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {sales.map((order) => (
              <div
                key={order.id}
                className="flex items-center justify-between p-4 bg-[var(--bg-secondary)] rounded-lg border border-[var(--border-color)]"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                    <IoCart className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[var(--text-primary)]">
                      {order.tableName || "Takeaway"}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)]">
                      {order.items.length} items •{" "}
                      {order.createdAt.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-bold text-xl text-orange-600">
                    ${order.total.toFixed(2)}
                  </span>
                  {!order.paid && (
                    <>
                      <button
                        onClick={() => handleEditOrder(order.id)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        title="Edit order"
                      >
                        <IoCreate className="w-5 h-5 text-gray-600" />
                      </button>
                      <button
                        onClick={() => handleDeleteOrder(order.id)}
                        className="p-2 hover:bg-red-100 rounded-lg transition-colors"
                        title="Delete order"
                      >
                        <IoTrash className="w-5 h-5 text-red-600" />
                      </button>
                      <button
                        onClick={() => handleConfirmPayment(order.id)}
                        className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-colors"
                        title="Confirm payment"
                      >
                        <IoCheckmark className="w-4 h-4" />
                        Confirm Payment
                      </button>
                    </>
                  )}
                  {order.paid && (
                    <span className="bg-green-100 text-green-700 px-4 py-2 rounded-lg font-semibold">
                      Paid
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <OrderFlow
        key={editingOrder?.id || "new"}
        isOpen={isOrderFlowOpen}
        onClose={() => {
          setIsOrderFlowOpen(false);
          setEditingOrder(null);
        }}
        onOrderComplete={handleOrderComplete}
        onOrderUpdate={handleOrderUpdate}
        editingOrder={editingOrder}
        tables={tables}
      />
    </div>
  );
};

export default Sale;
