import instance from "@/api/api";

export async function getPizzas(
  { limit = 15, offset = 0 } = {},
  token,
  params = {}
) {
  const response = await instance.get("/menus/pizzas/", {
    params: {
      available: true,
      limit,
      offset,
      ...params,
    },
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
}
