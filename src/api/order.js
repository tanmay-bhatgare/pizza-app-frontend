import instance from "@/api/api";

export async function placeOrder({ pizzaId, quantity = 1, token }) {
  const response = await instance.post(
    "/orders/",
    {},
    {
      params: {
        pizza_id: pizzaId,
        quantity: quantity,
      },
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response;
}
