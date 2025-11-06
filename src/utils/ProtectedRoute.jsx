import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { isLoggedIn } from "./auth";

/**
 * Wrap routes that require auth:
 * <Route element={<ProtectedRoute />}>
 *   <Route path="cart" element={<Cart />} />
 * </Route>
 */
export default function ProtectedRoute() {
  const location = useLocation();
  if (!isLoggedIn()) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  return <Outlet />;
}
