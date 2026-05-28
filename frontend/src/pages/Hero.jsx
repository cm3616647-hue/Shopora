import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="bg-gray-100 min-h-[90vh] flex items-center animate-fadeIn">
      <div className="container mx-auto px-6 flex flex-col-reverse md:flex-row items-center">

        {/* LEFT CONTENT */}
        <div className="md:w-1/2 text-center md:text-left animate-slideLeft">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 leading-tight animate-slideDown">
            Discover Your Perfect Style
          </h1>

          <p className="mt-4 text-gray-600 text-lg animate-fadeUp">
            Shop the latest trends with the best prices. Upgrade your wardrobe today.
          </p>

          <div className="mt-6 flex justify-center md:justify-start gap-4 animate-fadeUp delay-200">
            <Link
              to="/products"
              className="bg-black text-white px-6 py-3 rounded-lg 
                         transition duration-300 transform
                         hover:scale-105 hover:bg-gray-800 active:scale-95"
            >
              Shop Now
            </Link>

            <Link
              to="/products"
              className="border border-black px-6 py-3 rounded-lg 
                         transition duration-300 transform
                         hover:scale-105 hover:bg-black hover:text-white active:scale-95"
            >
              Explore
            </Link>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="md:w-1/2 mb-10 md:mb-0 flex justify-center animate-slideRight">
          <img
            src="https://tse4.mm.bing.net/th/id/OIP.RgYrLBLMquuUdf38JDSrYQHaHa?pid=Api&P=0&h=180"
            alt="hero"
            className="w-[400px] md:w-[500px] rounded-lg shadow-lg 
                       transition duration-500 hover:scale-110"
          />
        </div>

      </div>

      {/* ✨ Animations */}
      <style>
        {`
          .animate-fadeIn {
            animation: fadeIn 0.8s ease-in-out;
          }

          .animate-slideLeft {
            animation: slideLeft 0.8s ease-in-out;
          }

          .animate-slideRight {
            animation: slideRight 0.8s ease-in-out;
          }

          .animate-slideDown {
            animation: slideDown 0.6s ease-in-out;
          }

          .animate-fadeUp {
            opacity: 0;
            animation: fadeUp 0.6s ease forwards;
          }

          .delay-200 {
            animation-delay: 0.2s;
          }

          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }

          @keyframes slideLeft {
            from {
              opacity: 0;
              transform: translateX(-50px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }

          @keyframes slideRight {
            from {
              opacity: 0;
              transform: translateX(50px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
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
    </section>
  );
};

export default Hero;