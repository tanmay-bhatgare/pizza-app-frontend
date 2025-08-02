import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ToggleTheme } from "@/components";
import {useTokenStore, useUserStore} from "@/store";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const token = useTokenStore((state) => state.token);
  const setToken = useTokenStore((state) => state.setToken);
  const user = useUserStore((state) => state.user);
  const setUser = useUserStore((state) => state.setUser);
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    setUser(null);
    setToken(null);
    navigate("/login");
  };

  return (
    <nav className="w-full bg-[var(--bg)] text-[var(--text)] shadow-md px-4 py-3 flex justify-between items-center relative">
      <Link to="/" className="text-2xl font-bold">
        🍕 PizzaApp
      </Link>

      {/* Mobile Toggle */}
      <div className="lg:hidden">
        <button onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FaTimes size={28} /> : <FaBars size={28} />}
        </button>
      </div>

      {/* Desktop Nav */}
      <div className="hidden lg:flex space-x-8 items-center">
        <Link to="/" className="text-lg hover:underline">
          Home
        </Link>
        <Link to="/menu" className="text-lg hover:underline">
          Menu
        </Link>
        <Link to="/cart" className="text-lg hover:underline">
          Cart
        </Link>
        <button
          onClick={handleLogout}
          className="text-lg hover:underline cursor-pointer"
        >
          {token ? "Logout" : "Login"}
        </button>
        <ToggleTheme />
      </div>

      {/* Mobile Nav */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-[var(--bg-light)] flex flex-col items-start space-y-4 px-6 py-4 shadow-lg z-50 lg:hidden">
          <Link to="/" onClick={() => setMenuOpen(false)} className="text-lg">
            Home
          </Link>
          <Link
            to="/menu"
            onClick={() => setMenuOpen(false)}
            className="text-lg"
          >
            Menu
          </Link>
          <Link
            to="/cart"
            onClick={() => setMenuOpen(false)}
            className="text-lg"
          >
            Cart
          </Link>
          <button
            onClick={() => {
              handleLogout();
              setMenuOpen(false);
            }}
            className="text-lg"
          >
            {token ? "Logout" : "Login"}
          </button>
          <ToggleTheme />
        </div>
      )}
    </nav>
  );
}
