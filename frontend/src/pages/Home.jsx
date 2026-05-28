import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import Hero from "./Hero";
import Footer from "../components/Footer";
import ProductSlider from "./ProductSlider";

const Home = () => {

  const [products, setProducts] = useState([]);

  useEffect(() => {

    axios
      .get("http://localhost:5000/api/products")

      // ✅ FIX
      .then((res) => {
        console.log(res.data);

        setProducts(res.data.products);
      })

      .catch((err) => console.log(err));

  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen animate-fadeIn">
      <div className="animate-slideDown">
        <Hero />
      </div>

      <div className="animate-slideUp">
        <ProductSlider />
      </div>

      <h1 className="text-2xl font-bold mb-6 animate-fadeUp">
        Latest Products
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {products.length > 0 ? (

          products.map((p, index) => (
            <div
              key={p._id}
              className="animate-fadeUp transform transition duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ProductCard
                product={p}
              />
            </div>
          ))

        ) : (

          <p className="animate-pulse">No products found</p>

        )}

      </div>

      <div className="animate-fadeIn mt-10">
        <Footer />
      </div>

      {/* ✨ Animations */}
      <style>
        {`
          .animate-fadeIn {
            animation: fadeIn 0.6s ease-in-out;
          }

          .animate-slideDown {
            animation: slideDown 0.6s ease-in-out;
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

          @keyframes slideUp {
            from {
              opacity: 0;
              transform: translateY(30px);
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

export default Home;