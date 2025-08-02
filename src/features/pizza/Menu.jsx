import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useDebounce } from "use-debounce";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

import { priceOptions, availabilityOptions } from "@/constants";
import { getPizzas } from "@/api/pizza";
import { placeOrder } from "@/api/order";
import { useTokenStore, usePopupStore } from "@/store";
import {
  Pagination,
  Select,
  PizzaCard,
  OrderForm,
  NoUser,
  EmptyPizza,
} from "@/components";

const Menu = () => {
  const token = useTokenStore((state) => state.token);
  const { openPopup } = usePopupStore();
  const navigate = useNavigate();

  const [priceSortBy, setPriceSortBy] = useState("below_299");
  const [availabilitySortBy, setAvailabilitySortBy] = useState("true");
  const [pizzaNameQuery, setPizzaNameQuery] = useState("");
  const [debouncedQuery] = useDebounce(pizzaNameQuery, 400);

  const [page, setPage] = useState(1);
  const limit = 12;

  const parsePriceFilter = (filter) => {
    if (filter.startsWith("above_")) {
      const price = parseInt(filter.split("_")[1]);
      return { min_price: price };
    }

    if (filter.startsWith("below_")) {
      const price = parseInt(filter.split("_")[1]);
      return { max_price: price };
    }

    if (filter.startsWith("range_")) {
      const [, min, max] = filter.split("_");
      return {
        min_price: parseInt(min),
        max_price: parseInt(max),
      };
    }

    return {};
  };

  const parseAvailableFilter = (filter) => {
    return { available: filter === "true" };
  };

  const { data, isLoading, isError, error, isFetching } = useQuery({
    queryKey: ["pizzas", priceSortBy, availabilitySortBy, debouncedQuery, page],
    queryFn: async () => {
      const priceQuery = parsePriceFilter(priceSortBy);
      const availabilityQuery = parseAvailableFilter(availabilitySortBy);
      const nameQuery = { pizza_name: debouncedQuery };

      return await getPizzas({ limit, offset: (page - 1) * limit }, token, {
        ...priceQuery,
        ...availabilityQuery,
        ...nameQuery,
      });
    },
    enabled: !!token,
    keepPreviousData: true,
    staleTime: 1000 * 60 * 2, // 2 min caching
  });

  const submitOrder = async (pizza, quantity) => {
    try {
      const res = await placeOrder({
        pizzaId: pizza.id,
        quantity,
        token,
      });

      if (res.status !== 201 && res.status !== 200) {
        throw new Error(res.data?.detail || "Failed to place order");
      }

      toast.success(`Successfully placed order for ${pizza.name}`);
    } catch (err) {
      console.error("Order Error:", err);
      toast.error(
        err?.response?.data?.error || err.message || "Something went wrong"
      );
    }
  };

  const handlePizzaOrder = (pizzaData) => {
    openPopup(<OrderForm pizza={pizzaData} onSubmit={submitOrder} />);
  };

  if (!token) return <NoUser onClick={() => navigate("/login")} />;

  return (
    <div className="w-full min-h-screen flex flex-col bg-[var(--bg)] p-2 space-y-1">
      {/* Filters */}
      <div className="w-full bg-[var(--bg-light)] rounded-sm flex flex-col md:flex-row md:items-center md:justify-between gap-2 p-2">
        <input
          value={pizzaNameQuery}
          onChange={(e) => setPizzaNameQuery(e.target.value)}
          type="text"
          className="flex-1 p-2 rounded bg-[var(--input)] text-[var(--text)] border-2 border-[var(--border)] focus:outline-none hover:border-[var(--border-muted)] pt-sans-bold text-sm md:text-2xl"
          placeholder="craving for Pepperoni or Margarita?"
        />

        <div className="flex flex-wrap gap-2">
          <Select
            value={priceSortBy}
            onChange={setPriceSortBy}
            options={priceOptions}
          />
          <Select
            value={availabilitySortBy}
            onChange={setAvailabilitySortBy}
            options={availabilityOptions}
          />
        </div>
      </div>

      {/* Pizzas Grid */}
      {data?.total <= 0 ? (
        <div className="w-full h-screen flex justify-center items-center">
          <EmptyPizza />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {isLoading ? (
              <div className="flex flex-col items-center space-y-2">
                <div className="w-12 h-12 rounded-full border-t-2 animate-spin" />
                <p className="text-center col-span-full text-xl text-muted">
                  Loading pizzas...
                </p>
              </div>
            ) : isError ? (
              <p className="text-center col-span-full text-red-500">
                {error?.message || "Failed to load pizzas"}
              </p>
            ) : (
              data?.pizzas?.map((pizza) => (
                <PizzaCard
                  key={pizza.id}
                  pizza={pizza}
                  onClick={() => handlePizzaOrder(pizza)}
                />
              ))
            )}
          </div>

          {/* Pagination */}
          <Pagination
            total={data?.total || 0}
            page={page}
            limit={limit}
            onPageChange={(newPage) => setPage(newPage)}
          />
        </>
      )}
    </div>
  );
};

export default Menu;
