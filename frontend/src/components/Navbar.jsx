import { Link, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";

import {
  HiMenu,
  HiX,
  HiHome,
  HiShoppingCart,
  HiClipboardList,
  HiShieldCheck,
} from "react-icons/hi";

import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));

  const { cart, setCart } = useContext(CartContext);

  const totalItems = cart.reduce(
    (acc, item) => acc + item.qty,
    0
  );

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    setCart([]);

    navigate("/login");
  };

  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim()) {
      navigate(`/products?search=${search}`);
    } else {
      navigate("/products");
    }

    setMenuOpen(false);
  };

  return (
    <nav className="bg-black text-white shadow-lg sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">

        {/* LOGO */}
        <motion.div whileHover={{ scale: 1.05 }}>
          <Link to="/">
            <h1 className="text-3xl font-bold hover:text-yellow-400 transition">
              Shopora
            </h1>
          </Link>
        </motion.div>

        {/* SEARCH */}
        <form
          onSubmit={handleSearch}
          className="hidden md:flex flex-1 max-w-xl mx-8"
        >
          <input
            type="text"
            placeholder="Search products..."
            className="w-full px-4 py-2 rounded-l-lg outline-none text-black"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <motion.button
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 rounded-r-lg"
          >
            Search
          </motion.button>
        </form>

        {/* DESKTOP LINKS */}
        <div className="hidden md:flex items-center gap-5">

          <NavLink
            to="/"
            label="Home"
            icon={<HiHome />}
          />

          <NavLink
            to="/cart"
            label={`Cart (${totalItems})`}
            icon={<HiShoppingCart />}
          />

          <NavLink
            to="/orders"
            label="Orders"
            icon={<HiClipboardList />}
          />

          {user?.role === "admin" && (
            <NavLink
              to="/admin"
              label="Admin"
              icon={<HiShieldCheck />}
              special
            />
          )}

          {!user ? (
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to="/login"
                className="bg-white text-black px-4 py-2 rounded-lg font-medium hover:bg-gray-200 transition"
              >
                Login
              </Link>
            </motion.div>
          ) : (
            <div className="flex items-center gap-3">

              <span className="text-sm">
                Hi, {user.name}
              </span>

              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg"
              >
                Logout
              </motion.button>

            </div>
          )}
        </div>

        {/* MOBILE MENU BUTTON */}
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-3xl"
        >
          {menuOpen ? <HiX /> : <HiMenu />}
        </motion.button>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-black px-4 pb-6"
          >

            {/* MOBILE SEARCH */}
            <form
              onSubmit={handleSearch}
              className="flex mb-5"
            >
              <input
                type="text"
                placeholder="Search..."
                className="w-full px-4 py-2 rounded-l-lg outline-none text-black"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <button
                type="submit"
                className="bg-yellow-400 text-black px-5 rounded-r-lg font-semibold"
              >
                Go
              </button>
            </form>

            {/* MOBILE LINKS */}
            <div className="flex flex-col gap-4 text-lg">

              <MobileLink
                to="/"
                label="Home"
                setMenuOpen={setMenuOpen}
              />

              <MobileLink
                to="/cart"
                label={`Cart (${totalItems})`}
                setMenuOpen={setMenuOpen}
              />

              <MobileLink
                to="/orders"
                label="Orders"
                setMenuOpen={setMenuOpen}
              />

              {user?.role === "admin" && (
                <MobileLink
                  to="/admin"
                  label="Admin"
                  setMenuOpen={setMenuOpen}
                />
              )}

              {!user ? (
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="bg-white text-black py-2 rounded-lg text-center font-semibold"
                >
                  Login
                </Link>
              ) : (
                <button
                  onClick={handleLogout}
                  className="bg-red-500 py-2 rounded-lg"
                >
                  Logout
                </button>
              )}

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const NavLink = ({ to, label, icon, special }) => {
  return (
    <motion.div whileHover={{ y: -2 }}>
      <Link
        to={to}
        className={`flex items-center gap-1 transition hover:text-yellow-400 ${
          special ? "text-yellow-400 font-semibold" : ""
        }`}
      >
        {icon}
        {label}
      </Link>
    </motion.div>
  );
};

const MobileLink = ({
  to,
  label,
  setMenuOpen,
}) => {
  return (
    <motion.div whileTap={{ scale: 0.95 }}>
      <Link
        to={to}
        onClick={() => setMenuOpen(false)}
        className="block hover:text-yellow-400 transition"
      >
        {label}
      </Link>
    </motion.div>
  );
};

export default Navbar;