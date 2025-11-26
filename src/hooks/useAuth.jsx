import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("habitflow_user");
    if (saved === "logged_in") {
      setIsAuthenticated(true);
    }
    setIsLoading(false);
  }, []);

  const login = () => {
    localStorage.setItem("habitflow_user", "logged_in");
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem("habitflow_user");
    setIsAuthenticated(false);
  };

  // ⭐ the REQUIRED user object
  const user = isAuthenticated
    ? {
        name: "Raafiya",
        currentStreak: 3,
        experiencePoints: 120,
      }
    : null;

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        isLoading,
        login,
        logout,
        user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
