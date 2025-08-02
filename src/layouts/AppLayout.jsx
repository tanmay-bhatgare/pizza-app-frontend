import { Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";

import { Modal, Navbar } from "@/components";

export default function AppLayout() {
  return (
    <>
      <div className="min-h-screen bg-gray-100 text-gray-900 dark:bg-[var(--bg-dark)] dark:text-[var(--text)]">
        <Navbar />
        <main className="p-2">
          <Outlet />
        </main>
      </div>
      <ToastContainer
        position="top-center"
        autoClose={3000}
        theme="dark"
        pauseOnFocusLoss={false}
        pauseOnHover
      />
      <Modal />
    </>
  );
}
