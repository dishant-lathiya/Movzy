import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import Bookings from "./pages/Bookings";
import Contacts from "./pages/Contacts";
import TeamProfiles from "./pages/TeamProfiles";
import "./styles/admin.css";

function App() {
  return (
    <Router>
      <div className="admin-container">
        <Sidebar />
        <div className="main-content">
          <Header />
          <div className="admin-page-shell">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/users" element={<Users />} />
              <Route path="/bookings" element={<Bookings />} />
              <Route path="/contacts" element={<Contacts />} />
              <Route path="/team" element={<TeamProfiles />} />
            </Routes>
          </div>
        </div>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: "#111827",
              color: "#f8fafc",
              border: "1px solid #1f2937",
              borderRadius: "12px",
            },
            success: {
              iconTheme: { primary: "#10b981", secondary: "#ecfeff" },
            },
            error: {
              iconTheme: { primary: "#ef4444", secondary: "#fff1f2" },
            },
          }}
        />
      </div>
    </Router>
  );
}

export default App;
