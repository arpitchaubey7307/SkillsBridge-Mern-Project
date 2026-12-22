import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/api.jsx";

const UserContext = createContext();

function UserContextProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  async function login(data) {
    try {
      const { email, password } = data;
      const response = await api.post("/auth/login", { email, password });
      setUser(response.data.data);
      return response.data;
    } catch (err) {
      return { success: false, message: err.message };
    }
  }

  async function register(data) {
    try {
      const { name, email, password, confirmPassword } = data;
      if (password != confirmPassword) {
        return {
          success: false,
          message: "Confirm Password Does Not Match with Password",
        };
      }

      const response = await api.post("/auth/register", {
        name,
        email,
        password,
      });

      return response.data;
    } catch (err) {
      return { success: false, message: err.message };
    }
  }
  async function getMe() {
    try {
      setLoading(true);
      const response = await api.get("/auth/me");
      if (response.data.success) {
        setUser(response.data.data);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }
  async function logout() {
    try {
      const response = await api.post("/auth/logout");
      console.log(response.data);
      setUser(null);
    } catch (err) {
      console.log(err);
    }
  }
  useEffect(() => {
    getMe();
  }, []);

  return (
    <UserContext.Provider
      value={{ user, setUser, login, register, logout, loading }}
    >
      {children}
    </UserContext.Provider>
  );
}

// Custom Hook
function useUser() {
  const contextData = useContext(UserContext);
  return contextData;
}

export { UserContextProvider, useUser };
