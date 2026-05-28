import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    let currentProduct;

    axios
      .get(`http://localhost:5000/api/products/${id}`)
      .then((res) => {
        const data = res.data.product || res.data;
        setProduct(data);
        currentProduct = data;

        return axios.get("http://localhost:5000/api/products");
      })
      .then((res) => {
        const all = res.data.products || res.data;

        const filtered = all.filter((p) => p._id !== id);
        setRelated(filtered);
      })
      .catch((err) => console.log(err));
  }, [id]);

  if (!product) return <p className="p-6 animate-pulse">Loading...</p>;

  return (
    <div className="p-6 animate-fadeIn">

      {/* 🔥 MAIN PRODUCT */}
      <div className="flex gap-10 flex-wrap items-center animate-slideUp">

        {/* 🖼 Image Animation */}
        <div className="overflow-hidden rounded">
          <img
            src={product.image || "https://via.placeholder.com/300"}
            alt={product.name}
            className="w-80 h-80 object-cover 
                       transition duration-500 hover:scale-110"
          />
        </div>

        <div>
          <h1 className="text-2xl font-bold">
            {product.name}
          </h1>

          <p className="text-lg mt-2">
            ₹{product.price}
          </p>

          <p className="text-gray-500 mt-2">
            {product.category}
          </p>

          {/* 🔘 Button Animation */}
          <button
            onClick={() => addToCart(product)}
            className="bg-black text-white px-4 py-2 mt-4 rounded 
                       transition duration-300 transform 
                       hover:scale-105 hover:bg-gray-800 active:scale-95"
          >
            Add to Cart
          </button>
        </div>

      </div>

      {/* 🔥 RELATED PRODUCTS */}
      <div className="mt-12">
        <h2 className="text-xl font-bold mb-4">
          Related Products
        </h2>

        {related.length === 0 ? (
          <p className="animate-pulse">No related products</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {related.map((p, index) => (
              <div
                key={p._id}
                onClick={() => navigate(`/product/${p._id}`)}
                className="border p-3 rounded bg-white cursor-pointer 
                           transform transition duration-300 
                           hover:shadow-xl hover:-translate-y-2 hover:scale-105
                           animate-fadeUp"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="overflow-hidden">
                  <img
                    src={p.image || "https://via.placeholder.com/150"}
                    alt={p.name}
                    className="h-32 w-full object-cover 
                               transition duration-500 hover:scale-110"
                  />
                </div>

                <h3 className="font-bold text-sm mt-2">
                  {p.name}
                </h3>

                <p className="text-sm">
                  ₹{p.price}
                </p>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* ✨ Animations */}
      <style>
        {`
          .animate-fadeIn {
            animation: fadeIn 0.6s ease-in-out;
          }

          .animate-slideUp {
            animation: slideUp 0.6s ease-in-out;
          }

          .animate-fadeUp {
            opacity: 0;
            animation: fadeUp 0.5s ease forwards;
          }

          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }

          @keyframes slideUp {
            from {
              opacity: 0;
              transform: translateY(40px);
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

export default ProductDetails;