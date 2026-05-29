import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaChartPie,
  FaUsers,
  FaClipboardList,
  FaEnvelopeOpenText,
  FaShieldAlt,
  FaUserTie,
} from "react-icons/fa";

function Sidebar() {
  const navItems = [
    { to: "/", label: "Dashboard", icon: <FaChartPie /> },
    { to: "/users", label: "Users", icon: <FaUsers /> },
    { to: "/bookings", label: "Bookings", icon: <FaClipboardList /> },
    { to: "/contacts", label: "Contacts", icon: <FaEnvelopeOpenText /> },
    { to: "/team", label: "Team", icon: <FaUserTie /> },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="sidebar-brand-icon">
          <FaShieldAlt />
        </span>
        <div>
          <h2>Movzy Admin</h2>
          <p>Control Center</p>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) =>
              isActive ? "sidebar-link active" : "sidebar-link"
            }
          >
            <span className="sidebar-link-icon">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
