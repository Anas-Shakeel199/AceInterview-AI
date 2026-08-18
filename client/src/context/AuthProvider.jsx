import { useEffect, useState } from "react";
import AuthContext from "./AuthContext.jsx";
import authService from "../services/authService.js";

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check existing authentication
  const checkAuth = async () => {
    try {
      const response = await authService.getCurrentUser();

      setUser(response.data);
      setIsAuthenticated(true);
    } catch (error) {
      setUser(null);
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  // Login
  const login = async (credentials) => {
    const response = await authService.login(credentials);

    setUser(response.data);
    setIsAuthenticated(true);

    return response.data;
  };

  // Register
  const register = async (userData) => {
    const response = await authService.register(userData);

    setUser(response.data);
    setIsAuthenticated(true);

    return response.data;
  };

  // Logout
  const logout = async () => {
    try {
      await authService.logout();
    } finally {
      setUser(null);
      setIsAuthenticated(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  const value = {
    user,
    loading,
    isAuthenticated,

    login,
    register,
    logout,
    checkAuth,

    setUser,
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-slate-500">Loading...</p>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;