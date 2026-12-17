export const STATUSES = [
  "Pending",
  "Processing",
  "Completed",
  "Cancelled",
] as const;
export type Status = (typeof STATUSES)[number];
export type OrdersState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; orders: Order[]; customers: Customer[] };
export interface Order {
  id: string;
  customerId: string;
  date: string;
  status: Status;
  total: number;
}

export type SortDirection = "default" | "asc" | "desc";

export interface NewOrderData {
  name: string;
  status: Status;
  total: number;
  customerId: string;
}

export interface Customer {
  id: string;
  name: string;
}
export type CustomerNames = Map<string, string>;
export interface OrderRow {
  id: number;
  customer_id: number;
  status: Status;
  total: number | string;
  created_at: string;
}
export interface CustomerRow {
  id: number;
  name: string;
  created_at: string;
}