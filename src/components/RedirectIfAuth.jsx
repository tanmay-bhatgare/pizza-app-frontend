import { useEffect } from "react";
import {useUserStore} from "@/store";
import { useNavigate } from "react-router-dom";

const RedirectIfAuth = ({ children }) => {
  const user = useUserStore((state) => state.user);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate("/", { replace: true });
    }
  }, [user, navigate]);

  return !user ? children : null;
};

export default RedirectIfAuth;
