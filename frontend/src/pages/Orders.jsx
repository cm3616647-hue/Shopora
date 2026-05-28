import { useNavigate } from "react-router-dom";

const Orders = () => {
  const navigate = useNavigate();

  const orders =
    JSON.parse(localStorage.getItem("orders")) || [];

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6 animate-fadeIn">
      
      {/* Back Button */}
      <button
        onClick={() => navigate("/")}
        className="bg-black text-white px-4 py-2 rounded mb-6
                   transition transform duration-300
                   hover:scale-105 hover:bg-gray-800 active:scale-95"
      >
        ← Back to Home
      </button>

      <h1 className="text-3xl font-bold mb-6 animate-slideDown">
        Your Orders
      </h1>

      {orders.length === 0 ? (
        <div className="bg-white shadow-md rounded-lg p-6 w-80 text-center animate-fadeUp">
          <p className="text-gray-500 animate-pulse">No orders found 😢</p>
        </div>
      ) : (
        <div className="w-full max-w-md space-y-4">
          {orders.map((order, i) => (
            <div
              key={i}
              className="bg-white shadow-md rounded-lg p-5
                         transform transition duration-300
                         hover:shadow-xl hover:-translate-y-1 hover:scale-105
                         animate-fadeUp"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <p className="font-bold text-lg">
                Order #{i + 1}
              </p>

              <p className="text-gray-600 mt-2">
                Total: ₹{order.total}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* ✨ Animations */}
      <style>
        {`
          .animate-fadeIn {
            animation: fadeIn 0.6s ease-in-out;
          }

          .animate-slideDown {
            animation: slideDown 0.6s ease-in-out;
          }

          .animate-fadeUp {
            opacity: 0;
            animation: fadeUp 0.5s ease forwards;
          }

          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }

          @keyframes slideDown {
            from {
              opacity: 0;
              transform: translateY(-30px);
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

export default Orders;