import React from "react";
import { useUser } from "../context/UserContext";
import { Navigate } from "react-router-dom";
function RoleBasedprojectRoutes({ allowedRoles = [], children }) {
  const { user } = useUser();
  if (loading) {
    return <h1>Loading....</h1>;
  }
  const isAuthorized = allowedRoles.includes(user?.role);
  if (isAuthorized) {
    return children;
  }
  return <Navigate to="/login" />;
}

export default RoleBasedprojectRoutes;
