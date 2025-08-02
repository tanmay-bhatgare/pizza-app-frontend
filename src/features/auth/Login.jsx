import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {useTokenStore} from "@/store";
import { loginUser } from "@/api/user";
import { toast } from "react-toastify";

const Login = () => {
  const { setToken } = useTokenStore();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await loginUser(form);

      if (res.status !== 200 && res.status !== 201) {
        toast.error(
          err.response?.data?.error || err.message || "Something went wrong"
        );
        throw new Error(res.data?.detail || "Login failed");
      }

      const tokenData = res.data; // { access_token, token_type }

      if (tokenData.access_token) {
        setToken(tokenData.access_token);
        setForm({ email: "", password: "" }); // Optional: Clear form
        navigate("/", { state: { toast: "Login Successful!" } });
      } else {
        throw new Error("No access token received");
      }
    } catch (err) {
      console.error("Login Error:", err);
      setToken(null); // Clear token on error
      setError(
        err.response?.data?.error || err.message || "Something went wrong"
      );
      toast.error(
        err.response?.data?.error || err.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bg)] text-[var(--text)]">
      <form
        onSubmit={handleLogin}
        className="bg-[var(--bg-light)] p-6 rounded-xl shadow-xl w-full max-w-md space-y-4"
      >
        <div className="border-b">
          <h2 className="text-2xl font-bold text-center">Swagat Hai Ji🙏</h2>
        </div>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
          className="w-full p-2 rounded bg-[var(--input)] text-[var(--text)] border"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
          className="w-full p-2 rounded bg-[var(--input)] text-[var(--text)] border"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[var(--primary)] hover:bg-[var(--secondary)] text-white py-2 rounded mt-2 transition hover:cursor-pointer"
        >
          {loading ? "Logging..." : "Log In"}
        </button>

        <p className="text-sm text-center mt-2">
          Don't have an account?{" "}
          <Link to="/register" className="text-blue-500 underline">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
