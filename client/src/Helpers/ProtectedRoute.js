import React from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

const ProtectedRoute = ({ authRole, children }) => {
  const { isLoggedIn, role } = useSelector((state) => state.user);

  return isLoggedIn && authRole.includes(role) ? (
    children
  ) : role === "Student" ? (
    <Navigate to="/events" />
  ) : role === "Team" ? (
    <Navigate to="/dashboard" />
  ) : role === "Council" ? (
    <Navigate to="/reports" />
  ) : role === "Railway" ? (
    <Navigate to="/railway/admin" />
  ) : role === "RegDesk" ? (
    <Navigate to="/tml/regdesk" />
  ) : role === "Alumni" ? (
    <Navigate to="/alumni/dashboard" />
  ) : role === "AlumniAdmin" ? (
    <Navigate to="/alumniAdmin" />
  ) : // 🔹 FACULTY REDIRECT
  role === "Faculty1" ||
    role === "Faculty2" ||
    role === "Faculty3" ||
    role === "Faculty4" ? (
    <Navigate to="/permission/requests/admin" />
  ) : null;
};

const NotAccessibleRoute = ({ children }) => {
  const { isLoggedIn, role } = useSelector((state) => state.user);

  return isLoggedIn ? (
    role === "Student" ? (
      <Navigate to="/events" />
    ) : role === "Team" ? (
      <Navigate to="/dashboard" />
    ) : role === "Council" ? (
      <Navigate to="/reports" />
    ) : role === "Railway" ? (
      <Navigate to="/railway/admin" />
    ) : role === "RegDesk" ? (
      <Navigate to="/tml/regdesk" />
    ) : role === "Alumni" ? (
      <Navigate to="/alumni/dashboard" />
    ) : role === "AlumniAdmin" ? (
      <Navigate to="/alumniAdmin" />
    ) : // 🔹 FACULTY REDIRECT
    role === "Faculty1" ||
      role === "Faculty2" ||
      role === "Faculty3" ||
      role === "Faculty4" ? (
      <Navigate to="/permission/requests/admin" />
    ) : null
  ) : (
    children
  );
};

export { ProtectedRoute, NotAccessibleRoute };
