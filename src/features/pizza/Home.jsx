import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useQuery } from "@tanstack/react-query";

// ---
import { getPizzas } from "@/api/pizza";
import { placeOrder } from "@/api/order";
import { usePopupStore, useTokenStore } from "@/store";

import {
  PizzaCard,
  OrderForm,
  Pagination,
  NoUser,
  EmptyPizza,
} from "@/components";

export default function Home() {
  const token = useTokenStore((state) => state.token);
  const { openPopup } = usePopupStore();
  const navigate = useNavigate();

  const [page, setPage] = useState(1);
  const limit = 12;

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["pizzas-home", { page, limit, token }],
    queryFn: () => getPizzas({ limit, offset: (page - 1) * limit }, token),
    enabled: !!token, // prevent query if not logged in
    keepPreviousData: true,
    staleTime: 1000 * 60 * 2, // 2 mins
  });

  const submitOrder = async (pizza, quantity) => {
    try {
      const res = await placeOrder({
        pizzaId: pizza.id,
        quantity: quantity,
        token,
      });

      if (res.status !== 201 && res.status !== 200) {
        throw new Error(res.data?.detail || "Failed to place order");
      }

      toast.success(`Successfully placed order for ${pizza.name}`);
    } catch (err) {
      console.error("Order Error:", err);
      toast.error(
        err.response?.data?.error || err.message || "Something went wrong"
      );
    }
  };

  const handlePizzaOrder = (pizzaData) => {
    openPopup(<OrderForm pizza={pizzaData} onSubmit={submitOrder} />);
  };

  if (!token) return <NoUser onClick={() => navigate("/login")} />;

  if (isLoading)
    return (
      <div className="flex flex-col items-center space-y-2">
        <div className="w-12 h-12 rounded-full border-t-2 animate-spin" />
        <p className="text-center col-span-full text-xl text-muted">
          Loading pizzas...
        </p>
      </div>
    );

  if (isError)
    return (
      <div className="text-center text-red-600 py-6">
        {error?.response?.data?.error ||
          error?.message ||
          "Error fetching pizzas"}
      </div>
    );

  return data.total <= 0 ? (
    <div className="w-full h-screen flex justify-center items-center">
      <EmptyPizza />
    </div>
  ) : (
    <div className="flex flex-col justify-center">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.pizzas.map((pizza) => (
          <PizzaCard
            key={pizza.id}
            pizza={pizza}
            onClick={() => handlePizzaOrder(pizza)}
          />
        ))}
      </div>
      <Pagination
        total={data.total}
        page={page}
        limit={limit}
        onPageChange={setPage}
      />
    </div>
  );
}
