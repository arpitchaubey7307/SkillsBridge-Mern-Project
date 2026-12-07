import { createContext, useContext, useState } from "react";
import api from "../api/Api.jsx";
import Login from "./../pages/Login";
const UserContext = createContext();

function UserContextProvider({ children }) {
  const [user, setUser] = useState(null);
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

  return (
    <UserContext.Provider value={{ user, setUser, login, register }}>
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
