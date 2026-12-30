interface CloseDayModalProps {
  onClose: () => void;
  onConfirm: () => void;
  totalSales: number;
  totalExpenses: number;
  getCurrencySymbol: () => string;
}

const CloseDayModal: React.FC<CloseDayModalProps> = ({
  onClose,
  onConfirm,
  totalSales,
  totalExpenses,
  getCurrencySymbol,
}) => {
  const netTotal = totalSales - totalExpenses;

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <p className="text-xs sm:text-sm text-neutral-600 font-medium">
          Are you sure you want to close the day? This will finalize all transactions.
        </p>
      </div>

      {/* Summary */}
      <div className="space-y-4">
        {/* Total Sales */}
        <div className="flex items-center justify-between">
          <span className="text-neutral-600">Total Sales</span>
          <span className="text-xl font-semibold text-green-600">
            {getCurrencySymbol()}
            {totalSales.toFixed(2)}
          </span>
        </div>

        {/* Total Expenses */}
        <div className="flex items-center justify-between">
          <span className="text-neutral-600">Total Expenses</span>
          <span className="text-xl font-semibold text-red-600">
            {getCurrencySymbol()}
            {totalExpenses.toFixed(2)}
          </span>
        </div>

        {/* Divider */}
        <div className="border-t border-[var(--border-color)]"></div>

        {/* Net Total */}
        <div className="flex items-center justify-between">
          <span className="text-lg font-semibold text-neutral-700">
            New Total
          </span>
          <span className="text-2xl font-bold text-green-600">
            {getCurrencySymbol()}
            {netTotal.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-3 pt-2">
        <button
          onClick={onClose}
          className="px-6 py-2.5 cursor-pointer font-medium"
        >
          Cancel
        </button>
        <button
          onClick={onConfirm}
          className="px-6 py-2.5 cursor-pointer rounded-lg bg-orange-600 hover:bg-orange-700 text-white transition-colors font-semibold shadow-md"
        >
          Confirm Close
        </button>
      </div>
    </div>
  );
};

export default CloseDayModal;
