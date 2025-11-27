import React, { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import "./Styles.css";

export default function ResetPassword() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const email = state?.email;
  const [newPassword, setNewPassword] = useState("");

  async function submit(e) {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8081/api/auth/reset-password", {
        email,
        newPassword,
      });

      if (res.data.ok) {
        alert("Password updated!");
        navigate("/login");
      }
    } catch {
      alert("Failed to reset password.");
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Reset Password 🛠️</h1>
        <p className="auth-subtext">Set a new secure password.</p>

        <form className="auth-form" onSubmit={submit}>
          <div className="input-group">
            <span className="icon">🔒</span>
            <input
              type="password"
              placeholder="New password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
          </div>

          <button className="auth-btn">Update Password</button>
        </form>
      </div>
    </div>
  );
}
