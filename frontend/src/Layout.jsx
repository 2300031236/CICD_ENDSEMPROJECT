import React from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import "./Styles.css";

export default function Layout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("userName");
    navigate("/");
  };

  return (
    <div className="layout-container">
      <Sidebar onLogout={handleLogout} />
      <div className="layout-content">
        <Outlet />
      </div>
    </div>
  );
}
