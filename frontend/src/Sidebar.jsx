import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  BarChart3,
  LogOut,
} from "lucide-react";
import "./Sidebar.css";

export default function Sidebar({ onLogout }) {
  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <h2>Event<span>Flow</span></h2>
      </div>

      <nav className="sidebar-menu">
        <NavLink to="/dashboard" className="sidebar-link">
          <LayoutDashboard className="icon" />
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/events" className="sidebar-link">
          <CalendarDays className="icon" />
          <span>Events</span>
        </NavLink>
        <NavLink to="/attendees" className="sidebar-link">
          <Users className="icon" />
          <span>Attendees</span>
        </NavLink>
        <NavLink to="/reports" className="sidebar-link">
          <BarChart3 className="icon" />
          <span>Reports</span>
        </NavLink>
      </nav>

      <button className="logout-btn" onClick={onLogout}>
        <LogOut className="icon" />
        <span>Logout</span>
      </button>
    </div>
  );
}
