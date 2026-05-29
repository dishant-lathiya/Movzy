import React from "react";
import toast from "react-hot-toast";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    toast.error("Please login to continue", { id: "auth-required" });
    return (
      <Navigate
        to="/"
        replace
        state={{ openLoginModal: true, authTab: "login" }}
      />
    );
  }

  return children;
};

export default ProtectedRoute;
