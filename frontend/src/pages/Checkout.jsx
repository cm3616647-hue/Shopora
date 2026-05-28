import { useContext, useState } from "react";
import api from "../services/api";
import { CartContext } from "../context/CartContext";

const Checkout = () => {

  const { cart } =
    useContext(CartContext);

  const [loading, setLoading] =
    useState(false);

  // ✅ TOTAL PRICE
  const total = cart.reduce(
    (acc, item) =>
      acc + item.price * item.qty,
    0
  );

  // ✅ HANDLE CHECKOUT
  const handleCheckout = async () => {

    if (cart.length === 0) {
      alert("Cart is empty 😢");
      return;
    }

    try {

      setLoading(true);

      const res = await api.post(
        "/payment/create-checkout-session",
        { cart },
        { withCredentials: true }
      );

      // ✅ REDIRECT TO STRIPE
      window.location.href = res.data.url;

    } catch (error) {

      console.log(
        "Checkout Error:",
        error
      );

      alert(
        error.response?.data?.message ||
        "Checkout failed ❌"
      );

    } finally {

      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6 animate-fadeIn">

      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md animate-scaleUp">

        <h1 className="text-3xl font-bold text-center mb-6 animate-slideDown">
          Checkout
        </h1>

        {/* CART ITEMS */}
        <div className="space-y-4 mb-6">

          {cart.map((item, index) => (
            <div
              key={item._id}
              className="flex justify-between items-center border-b pb-3
                         animate-fadeUp"
              style={{ animationDelay: `${index * 0.1}s` }}
            >

              <div>
                <h2 className="font-semibold">
                  {item.name}
                </h2>

                <p className="text-gray-500 text-sm">
                  Qty: {item.qty}
                </p>
              </div>

              <p className="font-bold">
                ₹
                {item.price *
                  item.qty}
              </p>
            </div>
          ))}

        </div>

        {/* TOTAL */}
        <div className="flex justify-between items-center mb-6 animate-fadeUp">

          <span className="text-xl font-bold">
            Total
          </span>

          <span className="text-2xl font-bold text-green-600 animate-pulse">
            ₹{total}
          </span>

        </div>

        {/* PAY BUTTON */}
        <button
          onClick={handleCheckout}
          disabled={loading}
          className={`w-full py-3 rounded text-lg font-semibold text-white 
                     transition transform duration-300
                     ${
                       loading
                         ? "bg-gray-400 cursor-not-allowed"
                         : "bg-green-600 hover:bg-green-700 hover:scale-105 active:scale-95"
                     }`}
        >
          {loading
            ? "Processing..."
            : "Pay Now"}
        </button>

      </div>

      {/* ✨ Animations */}
      <style>
        {`
          .animate-fadeIn {
            animation: fadeIn 0.6s ease-in-out;
          }

          .animate-scaleUp {
            animation: scaleUp 0.5s ease-in-out;
          }

          .animate-slideDown {
            animation: slideDown 0.5s ease-in-out;
          }

          .animate-fadeUp {
            opacity: 0;
            animation: fadeUp 0.5s ease forwards;
          }

          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }

          @keyframes scaleUp {
            from {
              opacity: 0;
              transform: scale(0.9);
            }
            to {
              opacity: 1;
              transform: scale(1);
            }
          }

          @keyframes slideDown {
            from {
              opacity: 0;
              transform: translateY(-20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes fadeUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </div>
  );
};

export default Checkout;