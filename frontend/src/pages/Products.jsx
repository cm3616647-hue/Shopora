import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  const fetchProducts = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/products?search=${search}`
      );
      setProducts(res.data.products || []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    const delay = setTimeout(() => {
      fetchProducts();
    }, 400);

    return () => clearTimeout(delay);
  }, [search]);

  return (
    <div className="min-h-screen p-6 bg-gray-100 animate-fadeIn">
      
      <h2 className="text-3xl font-bold mb-6 text-center">
        🛍 All Products
      </h2>

      {/* 🔍 SEARCH INPUT */}
      <input
        type="text"
        placeholder="Search products..."
        className="border p-3 w-full mb-6 rounded-lg 
                   focus:outline-none focus:ring-2 focus:ring-black 
                   transition duration-300"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* ✅ GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {products.length > 0 ? (
          products.map((product, index) => (
            <div
              key={product._id}
              className="bg-white p-4 rounded-lg shadow 
                         transform transition duration-300 
                         hover:shadow-2xl hover:-translate-y-2 hover:scale-105
                         animate-fadeUp"
              style={{ animationDelay: `${index * 0.1}s` }} // stagger
            >
              {/* 🖼 Image Zoom */}
              <div className="overflow-hidden rounded">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-48 w-full object-cover 
                             transition duration-500 hover:scale-110"
                />
              </div>

              <h3 className="mt-3 font-semibold text-lg">
                {product.name}
              </h3>

              <p className="text-gray-600">₹{product.price}</p>

              <Link
                to={`/product/${product._id}`}
                className="block mt-3 bg-black text-white text-center py-2 rounded 
                           transition duration-300 hover:bg-gray-800 hover:tracking-wide"
              >
                View Details
              </Link>
            </div>
          ))
        ) : (
          <p className="col-span-full text-center animate-pulse">
            No products found 😢
          </p>
        )}

      </div>

      {/* ✨ Custom Animations */}
      <style>
        {`
          .animate-fadeIn {
            animation: fadeIn 0.6s ease-in-out;
          }

          .animate-fadeUp {
            opacity: 0;
            animation: fadeUp 0.5s ease forwards;
          }

          @keyframes fadeIn {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }

          @keyframes fadeUp {
            from {
              opacity: 0;
              transform: translateY(30px);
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

export default Products;