import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const ProductCard = ({ product }) => {

  const navigate = useNavigate();

  const { cart, setCart } =
    useContext(CartContext);

  const addToCart = () => {

    const existingItem = cart.find(
      (item) => item._id === product._id
    );

    let updatedCart;

    if (existingItem) {

      updatedCart = cart.map((item) =>
        item._id === product._id
          ? {
              ...item,
              qty: item.qty + 1,
            }
          : item
      );

    } else {

      updatedCart = [
        ...cart,
        {
          ...product,
          qty: 1,
        },
      ];
    }

    setCart(updatedCart);

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );

    alert("Added to cart ✅");
  };

  return (
    <div className="bg-white shadow-md rounded-xl overflow-hidden 
      hover:shadow-2xl transition duration-300 
      transform hover:-translate-y-2 animate-fade-in">

      {/* PRODUCT IMAGE */}
      <div className="overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="h-48 w-full object-cover cursor-pointer 
          transition duration-300 hover:scale-110"
          onClick={() =>
            navigate(`/product/${product._id}`)
          }
        />
      </div>

      {/* PRODUCT INFO */}
      <div className="p-4">

        <h2 className="font-semibold text-lg">
          {product.name}
        </h2>

        <p className="text-gray-500 text-sm">
          {product.category}
        </p>

        {/* PRICE + BUTTONS */}
        <div className="flex justify-between items-center mt-4">

          <span className="font-bold text-lg">
            ₹{product.price}
          </span>

          <div className="flex gap-2">

            <button
              onClick={() =>
                navigate(
                  `/product/${product._id}`
                )
              }
              className="bg-gray-200 px-3 py-1 rounded 
              hover:bg-gray-300 transition 
              active:scale-95"
            >
              View
            </button>

            <button
              onClick={addToCart}
              className="bg-black text-white px-3 py-1 rounded 
              hover:bg-gray-800 transition 
              active:scale-95"
            >
              Add
            </button>

          </div>
        </div>
      </div>

      {/* ANIMATIONS */}
      <style>
        {`
          .animate-fade-in {
            animation: fadeInUp 0.5s ease-in-out;
          }

          @keyframes fadeInUp {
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

export default ProductCard;