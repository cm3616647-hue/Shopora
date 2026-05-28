import { useEffect, useState } from "react";
import axios from "axios";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import { Link } from "react-router-dom";

const ProductSlider = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/products")
      .then((res) => {
        console.log("API:", res.data);
        setProducts(res.data.products || []);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="py-10 px-6 bg-gray-50 animate-fadeIn">
      
      <h2 className="text-3xl font-bold mb-6 text-center">
        🔥 Trending Products
      </h2>

      <Swiper
        modules={[Autoplay, Navigation]}
        spaceBetween={20}
        slidesPerView={1}
        loop={true}
        grabCursor={true}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        navigation
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 2 },
        }}
      >
        {Array.isArray(products) && products.length > 0 ? (
          products.map((product) => (
            <SwiperSlide key={product._id}>
              
              {/* 🔥 Animated Card */}
              <div className="bg-white rounded-lg shadow-md p-4 
                              transform transition duration-300 
                              hover:scale-105 hover:-translate-y-2 hover:shadow-2xl">

                {/* 🖼 Image Zoom Effect */}
                <div className="overflow-hidden rounded">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-48 w-full object-cover 
                               transition duration-500 
                               hover:scale-110"
                  />
                </div>

                <h3 className="mt-3 font-semibold text-lg">
                  {product.name}
                </h3>

                <p className="text-gray-600">₹{product.price}</p>

                {/* 🚀 Button Animation */}
                <Link
                  to={`/product/${product._id}`}
                  className="block mt-3 bg-black text-white text-center py-2 rounded 
                             transition duration-300 
                             hover:bg-gray-800 hover:tracking-wide"
                >
                  View Details
                </Link>

              </div>
            </SwiperSlide>
          ))
        ) : (
          <p className="text-center w-full animate-pulse">
            Loading products...
          </p>
        )}
      </Swiper>

      {/* ✨ Custom Fade Animation */}
      <style>
        {`
          .animate-fadeIn {
            animation: fadeIn 0.8s ease-in-out;
          }

          @keyframes fadeIn {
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

export default ProductSlider;