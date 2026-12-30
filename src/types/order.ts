export type TableStatus = "available" | "occupied";
export type OrderType = "dine-in" | "takeaway";

export interface Table {
  id: number;
  name: string;
  seats: number;
  status: TableStatus;
}

export interface OrderItem {
  productId: number;
  productName: string;
  category: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface Order {
  id: string;
  tableId?: number;
  tableName?: string;
  type: OrderType;
  items: OrderItem[];
  total: number;
  createdAt: Date;
  status: "pending" | "completed" | "cancelled";
  paid?: boolean;
}
