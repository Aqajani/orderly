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
    <div id="dashboard" className="flex min-h-screen">
      {isOpen ? <Sidebar onClose={handleClose} /> : null}

      <div id="main-section" className="flex flex-col flex-1">
        <Header isOpen={isOpen} onOpen={handleOpen} />

        <main>{children}</main>
      </div>
    </div>
  );
};

export default DashboardShell;
