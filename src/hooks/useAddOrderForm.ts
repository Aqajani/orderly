"use client";

import { useState } from "react";
import { NewOrderData, Status } from "@/types/type";

const INITIAL_FORM: NewOrderData = {
  name: "",
  status: "Pending",
  total: 0,
  customerId: "new",
};

export function useAddOrderForm() {
  const [newOrderData, setNewOrderData] = useState<NewOrderData>(INITIAL_FORM);
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);

  function handleNewCustomerName(e: React.ChangeEvent<HTMLInputElement>) {
    setNewOrderData((prev) => ({ ...prev, name: e.target.value }));
  }
  function handleNewStatusValue(e: React.ChangeEvent<HTMLSelectElement>) {
    setNewOrderData((prev) => ({
      ...prev,
      status: e.target.value as Status,
    }));
  }
  function handleNewTotalValue(e: React.ChangeEvent<HTMLInputElement>) {
    setNewOrderData((prev) => ({ ...prev, total: Number(e.target.value) }));
  }
  function handleCustomerId(e: React.ChangeEvent<HTMLSelectElement>) {
    setNewOrderData((perv) => ({ ...perv, customerId: e.target.value }));
  }
  function handleToggleForm() {
    setIsFormOpen((perv) => !perv);
  }

  function resetAndCloseForm() {
    setNewOrderData(INITIAL_FORM);
    setIsFormOpen(false);
  }
  return {
    newOrderData,
    handleNewCustomerName,
    handleNewStatusValue,
    handleNewTotalValue,
    handleCustomerId,
    isFormOpen,
    handleToggleForm,
    resetAndCloseForm,
  };
}
