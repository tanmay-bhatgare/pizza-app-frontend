import AppRouter from "@/router";
import { useEffect } from "react";
import { toast } from "react-toastify";

import { getUser } from "@/api/user";
import { useUserStore, useTokenStore } from "@/store";

export default function App() {
  const setUser = useUserStore((state) => state.setUser);
  const setToken = useTokenStore((state) => state.setToken);
  const token = useTokenStore((state) => state.token);

  useEffect(() => {
    async function fetchUser() {
      if (!token) return;

      try {
        const res = await getUser({ token });

        const user = res.data;

        setUser(user);
        toast.success(`Logged in as ${user.username}`);
      } catch (err) {
        console.error("Token invalid or expired", err);
        setUser(null);
        setToken(null);

        if (err.response && err.response.data?.error) {
          toast.error(err.response.data.error);
        } else {
          toast.error(err.message || "Something went wrong");
        }
      }
    }

    fetchUser();
  }, [token]);

  return <AppRouter />;
}
