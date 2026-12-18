import { Customer, CustomerRow, Order, OrderRow } from "@/types/type";

export function toOrder(row: OrderRow): Order {
  return {
    id: `${row.id}`,
    customerId: `${row.customer_id}`,
    date: new Date(row.created_at).toISOString(),
    status: row.status,
    total: Number(row.total),
  };
}
export function toOrders(data: OrderRow[]): Order[] {
  return data.map((row) => toOrder(row));
}

export function toCustomer(row: CustomerRow): Customer {
  return {
    id: `${row.id}`,
    name: row.name,
  };
}
export function toCustomers(data: CustomerRow[]): Customer[] {
  return data.map((row) => toCustomer(row));
}
