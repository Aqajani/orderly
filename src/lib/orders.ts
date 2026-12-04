import { CustomerNames, Order, SortDirection, Status } from "@/types/type";
import { dateFormatter, totalFormatter } from "./formatters";

export function filterOrders(
  orders: Order[],
  customerNames: CustomerNames,
  selectedStatus: Status | "All",
  searchTerm: string,
): Order[] {
  
  const term = searchTerm.trim().toLocaleLowerCase();
  return orders.filter((order) => {
    const searchable = [
      `#${order.id}`,
      customerNames.get(order.customerId),
      dateFormatter.format(new Date(order.date)),
      order.status,
      totalFormatter.format(order.total),
    ];
    const searchFilter = searchable.some((v) =>
      v?.toLocaleLowerCase().includes(term),
    );
    const statusFilter =
      selectedStatus === "All" ? true : order.status === selectedStatus;

    return searchFilter && statusFilter;
  });
}

export function sortOrders(
  filteredOrders: Order[],
  selectedSort: SortDirection,
): Order[] {
  switch (selectedSort) {
    case "default":
      return filteredOrders;
    case "asc":
    case "desc":
      return [...filteredOrders].sort((a, b) =>
        selectedSort === "asc" ? a.total - b.total : b.total - a.total,
      );
    default:
      return filteredOrders;
  }
}

export function calculateStats(orders: Order[]) {
  const totalSales = orders
    .filter((order) => order.status === "Completed")
    .reduce((acc, curr) => acc + curr.total, 0);

  const totalCustomers = new Set(orders.map((order) => order.customerId)).size;

  const totalOrders = orders.length;

  const totalPending = orders.filter(
    (order) => order.status === "Pending",
  ).length;

  return {
    totalSales,
    totalCustomers,
    totalOrders,
    totalPending,
  };
}

export function getCustomerName(
  customerId: string,
  customerNames: CustomerNames,
) {
  const name = customerNames.get(customerId);
  if (name === undefined) return "Unknown customer";
  return name;
}
