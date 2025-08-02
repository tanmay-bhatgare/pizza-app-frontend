import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Home from "@/features/pizza/Home";
import Menu from "@/features/pizza/Menu";
import Cart from "@/features/order/Cart";

import Login from "@/features/auth/Login";
import Register from "@/features/auth/Register";

import { NotFound, RedirectIfAuth } from "@/components";
import AppLayout from "@/layouts/AppLayout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <Home /> },
      {
        path: "login",
        element: (
          <RedirectIfAuth>
            <Login />
          </RedirectIfAuth>
        ),
      },
      {
        path: "register",
        element: (
          <RedirectIfAuth>
            <Register />
          </RedirectIfAuth>
        ),
      },
      { path: "menu", element: <Menu /> },
      { path: "cart", element: <Cart /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
