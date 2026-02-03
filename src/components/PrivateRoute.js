import { Navigate, Outlet } from "react-router-dom";
import jwtDecode from "jwt-decode";

export default function PrivateRoute() {

  const token = localStorage.getItem("token");

  // Not logged in → go to login page
  if (!token) {
    return <Navigate to="/login" />;
  }

  const user = jwtDecode(token);

  // If user tries to open an admin route but is not admin
  if (
    window.location.pathname.startsWith("/admin") &&
    user.role !== "admin"
  ) {
    return <Navigate to="/" />;   // send to home
  }

  return <Outlet />;
}
