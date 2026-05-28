import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    try {
      if (!name || !email || !password) {
        alert("Please fill all fields");
        return;
      }

      await register(name, email, password);

      alert("Registered successfully ✅");
      navigate("/login");
    } catch (error) {
      console.error(error);
      alert("Registration failed ❌");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gradient-to-br from-gray-900 to-gray-700">

      {/* 🎬 Animated Card */}
      <div className="bg-white/10 backdrop-blur-lg shadow-2xl p-8 rounded-2xl w-80 text-white animate-fadeUp">
        
        <h2 className="text-2xl font-bold mb-6 text-center">
          Create Account 🚀
        </h2>

        {/* Inputs */}
        <input
          className="w-full mb-3 p-3 rounded bg-white/20 border border-white/30 
                     placeholder-gray-300 text-white 
                     focus:outline-none focus:ring-2 focus:ring-white transition"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          className="w-full mb-3 p-3 rounded bg-white/20 border border-white/30 
                     placeholder-gray-300 text-white 
                     focus:outline-none focus:ring-2 focus:ring-white transition"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="w-full mb-4 p-3 rounded bg-white/20 border border-white/30 
                     placeholder-gray-300 text-white 
                     focus:outline-none focus:ring-2 focus:ring-white transition"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Button */}
        <button
          onClick={handleRegister}
          className="w-full py-2 rounded bg-white text-black font-semibold 
                     transition duration-300 transform 
                     hover:scale-105 hover:bg-gray-200 active:scale-95"
        >
          Register
        </button>

        {/* Login Redirect */}
        <p className="text-sm text-center mt-4 text-gray-300">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="underline cursor-pointer hover:text-white"
          >
            Login
          </span>
        </p>
      </div>

      {/* ✨ Animations */}
      <style>
        {`
          .animate-fadeUp {
            animation: fadeUp 0.6s ease forwards;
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
    </div>
  );
};

export default Register;