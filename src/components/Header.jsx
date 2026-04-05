import React, { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { LanguageContext } from "../contexts/LanguageContext";
import { AuthContext } from "../contexts/AuthContext";
import { useSelector } from "react-redux";

const Header = () => {
  const { lang, setLang } = useContext(LanguageContext);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.cartItems);
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const linkClass = ({ isActive }) =>
    isActive
      ? "text-blue-600 font-bold border-b-2 border-blue-600 pb-1"
      : "text-gray-600 hover:text-blue-500 transition-colors";

  return (
    <nav className="bg-white shadow-md px-6 py-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <NavLink to="/home" className="text-xl font-extrabold text-blue-600 flex items-center gap-2">
          🛍️ ShopReact
        </NavLink>

        {/* Nav Links */}
        <ul className="flex items-center gap-6 list-none">
          {user && (
            <>
              <li>
                {/* ✅ Fixed: Home goes to /home not / */}
                <NavLink to="/home" className={linkClass}>Home</NavLink>
              </li>
              <li>
                <NavLink to="/products" className={linkClass}>Products</NavLink>
              </li>
              <li>
                <NavLink to="/cart" className={linkClass}>
                  🛒 Cart
                  {cartCount > 0 && (
                    <span className="ml-1 bg-blue-600 text-white text-xs rounded-full px-2 py-0.5">
                      {cartCount}
                    </span>
                  )}
                </NavLink>
              </li>
              <li>
                <NavLink to="/contactus" className={linkClass}>Contact</NavLink>
              </li>
            </>
          )}
        </ul>

        {/* Right side: language + user */}
        <div className="flex items-center gap-4">
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            className="border border-gray-300 rounded-lg px-2 py-1 text-sm focus:outline-none"
          >
            <option value="en">🇬🇧 English</option>
            <option value="ar">🇪🇬 العربية</option>
          </select>

          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600 font-medium">
                Hi, {user.name?.split(" ")[0]} 👋
              </span>
              <button
                onClick={handleLogout}
                className="bg-red-500 text-white text-sm px-3 py-1 rounded-lg hover:bg-red-600 transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <NavLink
              to="/"
              className="bg-blue-600 text-white text-sm px-4 py-1.5 rounded-lg hover:bg-blue-700 transition"
            >
              Sign In
            </NavLink>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Header;
