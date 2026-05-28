import React from "react";
import { Link } from "react-router-dom";

import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaHome,
  FaBoxOpen,
  FaShoppingCart,
  FaPhoneAlt,
  FaQuestionCircle,
  FaShieldAlt,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-white mt-10 animate-footer">
      <div className="container mx-auto px-6 py-12 grid md:grid-cols-4 gap-10">

        {/* LOGO / ABOUT */}
        <div>
          <h2 className="text-3xl font-bold tracking-wide">
            MyShop
          </h2>

          <p className="mt-4 text-gray-400 leading-relaxed">
            Your one-stop shop for the latest trends and best deals.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="font-semibold mb-4 text-lg">
            Quick Links
          </h3>

          <ul className="space-y-3">

            <li>
              <Link
                to="/"
                className="flex items-center gap-2 hover:text-gray-300 transition hover:translate-x-1"
              >
                <FaHome />
                Home
              </Link>
            </li>

            <li>
              <Link
                to="/products"
                className="flex items-center gap-2 hover:text-gray-300 transition hover:translate-x-1"
              >
                <FaBoxOpen />
                Products
              </Link>
            </li>

            <li>
              <Link
                to="/cart"
                className="flex items-center gap-2 hover:text-gray-300 transition hover:translate-x-1"
              >
                <FaShoppingCart />
                Cart
              </Link>
            </li>

          </ul>
        </div>

        {/* SUPPORT */}
        <div>
          <h3 className="font-semibold mb-4 text-lg">
            Support
          </h3>

          <ul className="space-y-3 text-gray-400">

            <li className="flex items-center gap-2 hover:text-white transition cursor-pointer">
              <FaPhoneAlt />
              Contact Us
            </li>

            <li className="flex items-center gap-2 hover:text-white transition cursor-pointer">
              <FaQuestionCircle />
              Help Center
            </li>

            <li className="flex items-center gap-2 hover:text-white transition cursor-pointer">
              <FaShieldAlt />
              Privacy Policy
            </li>

          </ul>
        </div>

        {/* NEWSLETTER */}
        <div>
          <h3 className="font-semibold mb-4 text-lg">
            Subscribe
          </h3>

          <input
            type="email"
            placeholder="Enter email"
            className="w-full px-4 py-2 rounded text-black outline-none focus:ring-2 focus:ring-gray-400 transition"
          />

          <button className="mt-4 w-full bg-white text-black px-4 py-2 rounded hover:bg-gray-200 transition transform hover:scale-105 active:scale-95">
            Subscribe
          </button>

          {/* SOCIAL ICONS */}
          <div className="flex gap-4 mt-6 text-2xl">

            <FaFacebook className="hover:text-blue-500 cursor-pointer transition" />

            <FaInstagram className="hover:text-pink-500 cursor-pointer transition" />

            <FaTwitter className="hover:text-blue-400 cursor-pointer transition" />

            <FaYoutube className="hover:text-red-500 cursor-pointer transition" />

          </div>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="text-center py-4 border-t border-gray-700 text-gray-400 text-sm">
        © 2026 MyShop. All rights reserved.
      </div>

      {/* ANIMATION */}
      <style>
        {`
          .animate-footer {
            animation: fadeUp 0.8s ease-in-out;
          }

          @keyframes fadeUp {
            from {
              opacity: 0;
              transform: translateY(40px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </footer>
  );
};

export default Footer;