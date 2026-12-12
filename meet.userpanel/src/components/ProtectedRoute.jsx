import React from "react";
import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute() {
  const token = localStorage.getItem("meet_token");
  const user = localStorage.getItem("meet_user");

  if (!token || !user) {
    return <Navigate to="/signin" replace />;
  }

  return <Outlet />;
}
