import { createContext, useState, useEffect } from "react";
import api from "../services/api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // LOGIN
const login = async (email, password) => {
  const res = await api.post("/auth/login", {
    email,
    password,
  });

  // ✅ SAVE TOKEN
  localStorage.setItem("token", res.data.token);

  // ✅ ADD THIS LINE (VERY IMPORTANT 🔥)
  localStorage.setItem("user", JSON.stringify(res.data.user));

  // ✅ SET USER STATE
  setUser(res.data.user);

  return res.data;
};

  // REGISTER
  const register = async (name, email, password) => {
    const res = await api.post("/auth/register", {
      name,
      email,
      password,
    });

    return res.data;
  };

  // GET PROFILE (protected route)
  const getProfile = async () => {
    try {
      const res = await api.get("/auth/profile");
      setUser(res.data);
    } catch (err) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user"); // ✅ ADD THIS
  setUser(null);
};

  useEffect(() => {
    if (localStorage.getItem("token")) {
      getProfile();
    } else {
      setLoading(false);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};