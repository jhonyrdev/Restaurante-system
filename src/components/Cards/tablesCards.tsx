interface TableCardProps {
  tableNumber: number;
  capacity: number;
  status: "available" | "occupied" | "ready";
  onClick?: () => void;
}

export const TableCard = ({
  tableNumber,
  capacity,
  status,
  onClick,
}: TableCardProps) => {
  const statusColors = {
    available: "bg-green-50 border-green-200",
    occupied: "bg-orange-50 border-orange-200",
    ready: "bg-red-50 border-red-200",
  };

  const badgeColors = {
    available: "bg-green-500 text-white",
    occupied: "bg-orange-500 text-white",
    ready: "bg-red-500 text-white",
  };

  const statusText = {
    available: "Available",
    occupied: "Occupied",
    ready: "Ready",
  };

  return (
    <button
      onClick={onClick}
      className={`relative rounded-lg p-6 border-2 ${statusColors[status]} transition-all hover:shadow-md`}
    >
      <div className="absolute top-3 right-3">
        <span
          className={`text-xs font-semibold px-3 py-1 rounded-full ${badgeColors[status]}`}
        >
          {statusText[status]}
        </span>
      </div>
      <div className="text-center mt-6">
        <div className="text-xl font-bold text-[#000] mb-2">
          Table {tableNumber}
        </div>
        <div className="flex items-center justify-center gap-1 text-sm text-[#6b5d52]">
          <span>👥</span>
          <span>{capacity}</span>
        </div>
      </div>
    </button>
  );
};
