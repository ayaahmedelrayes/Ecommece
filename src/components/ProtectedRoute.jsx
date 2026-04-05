import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { user } = useContext(AuthContext); // ✅ Fixed: destructure user from context

  return user ? children : <Navigate to="/" replace={true} />;
};

export default ProtectedRoute;
