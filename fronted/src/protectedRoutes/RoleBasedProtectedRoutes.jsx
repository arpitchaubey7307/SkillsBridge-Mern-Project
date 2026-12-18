import React from "react";
import { useUser } from "../context/UserContext";
import { Navigate } from "react-router-dom";
function RoleBasedprojectRoutes({ role = [], children }) {
  const { user } = useUser();
  const isAuthorized = allowedRoles.includes(user?.role);
  if (isFreelancer) {
    return children;
  }
  return <Navigate to="/login" />;
}

export default RoleBasedprojectRoutes;
