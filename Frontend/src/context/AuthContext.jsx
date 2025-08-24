import { jwtDecode } from "jwt-decode";
import React, { createContext, useContext, useState, useEffect } from "react";
import api from "../utils/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decoded = jwtDecode(token);
        if (decoded.exp && decoded.exp > Date.now() / 1000) {
          setUser(decoded);
        } else {
          localStorage.removeItem("token");
        }
      } catch (error) {
        console.error("Failed to decode token:", error);
        localStorage.removeItem("token");
      }
    }
    setLoading(false);
  }, []);

  const login = async (role, credentials) => {
    setLoading(true);
    try {
      const response = await api.post(`/${role}/login`, credentials);
      const { name, token, email } = response;
      localStorage.setItem("token", token);
      localStorage.setItem("username", JSON.stringify(name));
      localStorage.setItem("email", JSON.stringify(email));
      setUser(jwtDecode(token));
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Login failed.",
      };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("token");
  };

  const signup = async (role, userData) => {
    setLoading(true);
    try {
      await api.post(`/${role}/register`, userData);

      const loginResponse = await login(role, {
        email: userData.email,
        password: userData.password,
      });

      if (loginResponse.success) {
        return { success: true };
      } else {
        throw new Error("Auto-login failed after signup");
      }
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message ||
          "Signup failed. Please try again later!",
      };
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, signup, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
