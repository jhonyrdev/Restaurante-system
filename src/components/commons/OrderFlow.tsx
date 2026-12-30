import React, { useState, useMemo } from "react";
import { Modal } from "./modal";
import { IoAdd, IoRemove, IoCheckmark } from "react-icons/io5";
import { GoPackage } from "react-icons/go";
import type { Table, OrderItem, OrderType } from "../../types/order";
import type { Product } from "../../types/product";
import { useProducts } from "../../contexts/products";

type Step = "select-table" | "add-products" | "review-order" | "order-complete";

interface StepperProps {
  currentStep: Step;
}

const Stepper: React.FC<StepperProps> = ({ currentStep }) => {
  const steps = [
    { id: 1, key: "select-table" as Step, label: "Select Table" },
    { id: 2, key: "add-products" as Step, label: "Add Products" },
  ];

  const getCurrentStepIndex = () => {
    return steps.findIndex((step) => step.key === currentStep);
  };

  const currentIndex = getCurrentStepIndex();

  return (
    <div className="mb-4">
      <div className="flex items-center justify-center">
        {steps.map((step, index) => (
          <React.Fragment key={step.id}>
            {/* Step Circle */}
            <div className="flex flex-col items-center">
              <div
                className={`w-7 h-7 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-semibold text-xs md:text-sm transition-all ${
                  index <= currentIndex
                    ? "bg-orange-500 text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                {step.id}
              </div>
            </div>

            {/* Connector Line */}
            {index < steps.length - 1 && (
              <div
                className={`h-0.5 w-10 sm:h-0.5 sm:w-16 mx-2 transition-all ${
                  index < currentIndex ? "bg-orange-500" : "bg-gray-300"
                }`}
              />
            )}
          </React.Fragment>
        ))}
      </div>
      <div className="text-center mt-4">
        <p className="text-xs sm:text-sm text-gray-600 font-medium">
          {steps[currentIndex]?.label || "Let's get started"}
        </p>
      </div>
    </div>
  );
};

interface OrderFlowProps {
  isOpen: boolean;
  onClose: () => void;
  tables: Table[];
  editingOrder?: {
    id: string;
    tableId?: number;
    tableName?: string;
    type: OrderType;
    items: OrderItem[];
    total: number;
  } | null;
  onOrderComplete?: (order: {
    tableId?: number;
    tableName?: string;
    type: OrderType;
    items: OrderItem[];
    total: number;
  }) => void;
  onOrderUpdate?: (order: {
    tableId?: number;
    tableName?: string;
    type: OrderType;
    items: OrderItem[];
    total: number;
  }) => void;
}

const OrderFlow: React.FC<OrderFlowProps> = ({
  isOpen,
  onClose,
  tables,
  editingOrder,
  onOrderComplete,
  onOrderUpdate,
}) => {
  const { products } = useProducts();
  const [currentStep, setCurrentStep] = useState<Step>(() =>
    editingOrder ? "add-products" : "select-table",
  );
  const [selectedTable, setSelectedTable] = useState<Table | null>(() => {
    if (editingOrder?.tableId) {
      return tables.find((t) => t.id === editingOrder.tableId) || null;
    }
    return null;
  });
  const [orderType, setOrderType] = useState<OrderType>(() =>
    editingOrder ? editingOrder.type : "dine-in",
  );
  const [orderItems, setOrderItems] = useState<OrderItem[]>(() =>
    editingOrder ? editingOrder.items : [],
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [showProductDropdown, setShowProductDropdown] = useState(false);

  // Filtrar productos habilitados y por búsqueda
  const filteredProducts = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    return products.filter(
      (p) =>
        p.enabled &&
        (p.name.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)),
    );
  }, [searchQuery, products]);

  // Calcular total
  const orderTotal = useMemo(() => {
    return orderItems.reduce((sum, item) => sum + item.totalPrice, 0);
  }, [orderItems]);

  const handleTableSelect = (table: Table) => {
    if (table.status === "available") {
      setSelectedTable(table);
      setOrderType("dine-in");
      setCurrentStep("add-products");
    }
  };

  const handleTakeaway = () => {
    setSelectedTable(null);
    setOrderType("takeaway");
    setCurrentStep("add-products");
  };

  const handleAddProduct = (product: Product) => {
    const existingItem = orderItems.find(
      (item) => item.productId === product.id,
    );

    if (existingItem) {
      // Incrementar cantidad
      setOrderItems((prev) =>
        prev.map((item) =>
          item.productId === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
                totalPrice: (item.quantity + 1) * item.unitPrice,
              }
            : item,
        ),
      );
    } else {
      // Agregar nuevo item
      const newItem: OrderItem = {
        productId: product.id,
        productName: product.name,
        category: product.category,
        quantity: 1,
        unitPrice: product.price,
        totalPrice: product.price,
      };
      setOrderItems((prev) => [...prev, newItem]);
    }

    setSearchQuery("");
    setShowProductDropdown(false);
  };

  const handleUpdateQuantity = (productId: number, delta: number) => {
    setOrderItems((prev) =>
      prev
        .map((item) => {
          if (item.productId === productId) {
            const newQuantity = item.quantity + delta;
            if (newQuantity <= 0) return null;
            return {
              ...item,
              quantity: newQuantity,
              totalPrice: newQuantity * item.unitPrice,
            };
          }
          return item;
        })
        .filter((item): item is OrderItem => item !== null),
    );
  };

  const handleCompleteSale = () => {
    const order = {
      tableId: selectedTable?.id,
      tableName: selectedTable?.name,
      type: orderType,
      items: orderItems,
      total: orderTotal,
    };

    // Si estamos editando, llamar a onOrderUpdate, si no, a onOrderComplete
    if (editingOrder) {
      onOrderUpdate?.(order);
    } else {
      onOrderComplete?.(order);
    }

    handleReset();
  };

  const handleReset = () => {
    setCurrentStep("select-table");
    setSelectedTable(null);
    setOrderType("dine-in");
    setOrderItems([]);
    setSearchQuery("");
    setShowProductDropdown(false);
    onClose();
  };

  const renderSelectTable = () => (
    <div className="space-y-6">
      <div className="mb-3">
        <p className="text-xs sm:text-sm md:text-base text-orange-800 font-medium">
          Choose a table for the order
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-0">
        {tables.map((table) => (
          <button
            key={table.id}
            onClick={() => handleTableSelect(table)}
            disabled={table.status === "occupied"}
            className={`p-6 rounded-xl border-2 transition-all ${
              table.status === "available"
                ? "border-green-500 hover:bg-green-50 cursor-pointer"
                : "border-gray-300 opacity-50 cursor-not-allowed bg-gray-50"
            }`}
          >
            <div className="flex flex-col items-center gap-3">
              <div>
                <p className="font-medium text-sm sm:font-bold sm:text-md md:text-lg text-[#000]">
                  {table.name}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="flex justify-center pt-4">
        <a
          onClick={handleTakeaway}
          className="px-6 py-3 text-[#2d2520] transition-all flex items-center gap-2 text-xs sm:text-sm font-normal cursor-pointer"
        >
          <GoPackage className="w-4 h-4" />
          Takeaway Order Instead
        </a>
      </div>
    </div>
  );

  const renderAddProducts = () => (
    <div className="space-y-6">
      <div className="mb-3">
        <p className="text-xs sm:text-sm md:text-base text-orange-800 font-medium">
          {selectedTable ? `${selectedTable.name} • dine-in` : "Takeaway order"}
        </p>
      </div>

      <div className="space-y-6">
        {/* Buscador de Productos */}
        <div className="mb-6">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowProductDropdown(true);
              }}
              onFocus={() => setShowProductDropdown(true)}
              placeholder="Search products..."
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:outline-none"
            />
            {showProductDropdown &&
              searchQuery &&
              filteredProducts.length > 0 && (
                <div className="absolute z-10 w-full mt-2 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                  {filteredProducts.map((product) => (
                    <button
                      key={product.id}
                      onClick={() => handleAddProduct(product)}
                      className="w-full px-4 py-3 text-left hover:bg-orange-50 transition-colors border-b border-gray-100 last:border-b-0"
                    >
                      <div className="font-medium text-[#000]">
                        {product.name}
                      </div>
                      <div className="flex justify-between items-center mt-1">
                        <span className="text-xs text-neutral-800">
                          {product.category}
                        </span>
                        <span className="text-sm font-bold text-orange-600">
                          ${product.price.toFixed(2)}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
          </div>
        </div>

        {/* Order Summary */}
        <div className="flex flex-col ">
          {orderItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-3">
                <GoPackage className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-[var(--text-secondary)] text-sm">
                Add items to the order
              </p>
            </div>
          ) : (
            <>
              {/* Lista de productos con scroll */}
              <div className="flex-1 space-y-3 overflow-y-auto max-h-[150px] pr-2">
                {orderItems.map((item) => (
                  <div
                    key={item.productId}
                    className="flex justify-between items-center"
                  >
                    <div className="flex-1">
                      <p className="font-medium text-[#000]">
                        {item.productName}
                      </p>
                      <p className="text-xs text-neutral-800">
                        ${item.unitPrice.toFixed(2)} each
                      </p>
                    </div>
                    <div className="flex flex-col sm:flex-row items-center gap-2">
                      <div className="flex items-center gap-1 sm:gap-0">
                        <button
                          onClick={() =>
                            handleUpdateQuantity(item.productId, -1)
                          }
                          className="w-5 h-5 sm:w-7 sm:h-7 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
                        >
                          <IoRemove className="w-3 h-3 sm:w-4 sm:h-4" />
                        </button>
                        <span className="w-4 sm:w-8 text-center font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            handleUpdateQuantity(item.productId, 1)
                          }
                          className="w-5 h-5 sm:w-7 sm:h-7 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
                        >
                          <IoAdd className="w-3 h-3 sm:w-4 sm:h-4" />
                        </button>
                      </div>
                      <div>
                        <span className="font-bold text-[#000] ml-2 w-16 text-right">
                          ${item.totalPrice.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer fijo con total y botón */}
              <div className="pt-3 border-t border-[var(--border-color)] mt-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-bold text-lg">Total</span>
                  <span className="font-bold text-xl text-orange-600">
                    ${orderTotal.toFixed(2)}
                  </span>
                </div>
                <button
                  onClick={handleCompleteSale}
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <IoCheckmark className="w-5 h-5" />
                  {editingOrder ? "Update Order" : "Complete Sale"}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );

  const renderStep = () => {
    switch (currentStep) {
      case "select-table":
        return renderSelectTable();
      case "add-products":
        return renderAddProducts();
      default:
        return null;
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleReset}
      title={editingOrder ? "Edit Order" : "New Order"}
      size="xl"
      showCloseButton={true}
      closeOnOverlayClick={false}
    >
      <Stepper currentStep={currentStep} />
      {renderStep()}
    </Modal>
  );
};

export default OrderFlow;
