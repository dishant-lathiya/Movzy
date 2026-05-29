import React from "react";
import { useLocation } from "react-router-dom";
import { FaCalendarAlt } from "react-icons/fa";

function Header() {
  const location = useLocation();

  const routeTitleMap = {
    "/": "Dashboard Overview",
    "/users": "User Management",
    "/bookings": "Bookings Management",
    "/contacts": "Contacts Management",
  };

  const heading = routeTitleMap[location.pathname] || "Admin Panel";
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <header className="admin-header">
      <div>
        <p className="header-label">Welcome back</p>
        <h1>{heading}</h1>
      </div>
      <div className="header-date">
        <FaCalendarAlt />
        <span>{today}</span>
      </div>
    </header>
  );
}

export default Header;
