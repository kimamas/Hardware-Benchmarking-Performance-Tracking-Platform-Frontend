import React from "react";
import { Navigate } from "react-router-dom";
import AuthService from "../services/AuthService";
import { toast } from "react-toastify";
const ProtectedRoute = ({ children, roles }) => {
  if (!AuthService.isAuthenticated()) {
    toast.warn("Your token has expired");
    return <Navigate to="/" replace />;
  }
  if (roles && !roles.some((role) => AuthService.hasRole(role))) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export default ProtectedRoute;
