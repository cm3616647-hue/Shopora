import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Success = () => {
  const [order, setOrder] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const total = cart.reduce(
      (acc, item) => acc + item.price * item.qty,
      0
    );

    const orders =
      JSON.parse(localStorage.getItem("orders")) || [];

    const newOrder = { cart, total };

    orders.push(newOrder);

    localStorage.setItem("orders", JSON.stringify(orders));
    localStorage.removeItem("cart");

    setOrder(newOrder); // 👈 only for UI display
  }, []);

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      
      <div className="bg-white p-8 rounded-2xl shadow-xl text-center w-[350px] animate-fadeIn">
        
        {/* ✅ Animated Checkmark */}
        <div className="text-green-500 text-6xl mb-4 animate-bounce">
          ✔
        </div>

        <h1 className="text-2xl font-bold mb-2">
          Payment Successful 🎉
        </h1>

        <p className="text-gray-600 mb-4">
          Your order has been placed successfully.
        </p>

        {/* 🧾 Order Summary */}
        {order && (
          <div className="text-left bg-gray-50 p-3 rounded mb-4 max-h-40 overflow-y-auto">
            {order.cart.map((item, index) => (
              <div key={index} className="flex justify-between text-sm mb-1">
                <span>{item.name} x {item.qty}</span>
                <span>₹{item.price * item.qty}</span>
              </div>
            ))}

            <hr className="my-2" />

            <div className="flex justify-between font-bold">
              <span>Total</span>
              <span>₹{order.total}</span>
            </div>
          </div>
        )}

        {/* 🔘 Button */}
        <button
          onClick={() => navigate("/")}
          className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition"
        >
          Go to Home
        </button>
      </div>

      {/* ✨ Custom Animation */}
      <style>
        {`
          .animate-fadeIn {
            animation: fadeIn 0.6s ease-in-out;
          }

          @keyframes fadeIn {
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

export default Success;