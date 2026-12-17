"use client";

import { useState, useEffect, useMemo } from "react";
import {
  OrdersState,
  Order,
  Customer,
  Status,
  NewOrderData,
} from "@/types/type";

const EMPTY: Customer[] = [];

export function useOrders() {
  const [ordersState, setOrdersState] = useState<OrdersState>({
    status: "loading",
  });
  const [actionError, setActionError] = useState<null | string>(null);

  useEffect(() => {
    async function loadOrders() {
      try {
        const [ordersResp, customersResp] = await Promise.all([
          fetch("/api/orders"),
          fetch("/api/customers"),
        ]);
        if (ordersResp.ok && customersResp.ok) {
          const orderResult: Order[] = await ordersResp.json();
          const customersResult: Customer[] = await customersResp.json();
          setOrdersState({
            status: "success",
            orders: orderResult,
            customers: customersResult,
          });
        } else {
          throw new Error(
            `failed to GET with status ${ordersResp.status} and ${customersResp.status}`,
          );
        }
      } catch (e) {
        setOrdersState({ status: "error", message: "failed to load data" });
        console.error(e);
      }
    }
    loadOrders();
  }, []);

  const customers =
    ordersState.status === "success" ? ordersState.customers : EMPTY;

  const customerNames = useMemo(
    () => new Map(customers.map((c) => [c.id, c.name])),
    [customers],
  );

  async function statusUpdateHandler(orderID: string, newStatus: Status) {
    try {
      const response = await fetch(`/api/orders/${orderID}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (response.ok) {
        const data: Order = await response.json();
        setOrdersState((prev) => {
          if (prev.status === "success") {
            const newOrders = prev.orders.map((order) =>
              order.id === orderID ? data : order,
            );
            return { ...prev, orders: newOrders };
          } else {
            return prev;
          }
        });
        setActionError(null);
      } else {
        const error = await response.json();
        throw new Error(error.error);
      }
    } catch (e) {
      setActionError(
        `Failed to update the order status. "${e instanceof Error ? e.message : e}"`,
      );
      console.error("PATCH failed:", e);
    }
  }

  async function orderDeleteHandler(orderID: string) {
    if (!window.confirm("Would you like to delete this order?")) {
      return;
    }
    try {
      const response = await fetch(`/api/orders/${orderID}`, {
        method: "DELETE",
      });
      if (response.ok) {
        setOrdersState((prev) => {
          if (prev.status === "success") {
            const newOrders = prev.orders.filter(
              (order) => order.id !== orderID,
            );
            return { ...prev, orders: newOrders };
          } else {
            return prev;
          }
        });
        setActionError(null);
      } else {
        const error = await response.json();
        throw new Error(error.error);
      }
    } catch (e) {
      setActionError(
        `Failed to delete the order. "${e instanceof Error ? e.message : e}"`,
      );
      console.error("DELETE failed:", e);
    }
  }

  async function addOrder(newOrderData: NewOrderData): Promise<boolean> {
    if (ordersState.status !== "success") return false;

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newOrderData),
      });

      if (response.ok) {
        const data: { newOrder: Order; newCustomer: Customer | null } =
          await response.json();
        setOrdersState((prev) => {
          if (prev.status === "success") {
            return !data.newCustomer
              ? { ...prev, orders: [...prev.orders, data.newOrder] }
              : {
                  ...prev,
                  orders: [...prev.orders, data.newOrder],
                  customers: [...prev.customers, data.newCustomer],
                };
          } else {
            return prev;
          }
        });
        setActionError(null);
        return true;
      } else {
        const error = await response.json();
        throw new Error(error.error);
      }
    } catch (e) {
      setActionError(
        `Failed to add the order. "${e instanceof Error ? e.message : e}"`,
      );
      console.error("POST failed:", e);
      return false;
    }
  }

  return {
    ordersState,
    actionError,
    customerNames,
    statusUpdateHandler,
    orderDeleteHandler,
    addOrder,
  };
}
