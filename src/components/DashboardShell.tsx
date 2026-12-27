"use client";
import { useState } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";

const DashboardShell = ({ children }: { children: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  function handleOpen() {
    setIsOpen(true);
  }
  function handleClose() {
    setIsOpen(false);
  }
  return (
    <div id="dashboard" className="flex">
      <Sidebar isOpen={isOpen} onClose={handleClose} />

      <div id="main-section" className="min-w-0 flex flex-col flex-1">
        <Header onOpen={handleOpen} />

        <main>{children}</main>
      </div>
    </div>
  );
};

export default DashboardShell;
