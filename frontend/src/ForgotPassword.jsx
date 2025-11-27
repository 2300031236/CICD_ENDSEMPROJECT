import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Styles.css";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    try {
      await axios.post("http://localhost:9001/api/auth/forgot-password", { email });
      alert("OTP sent to your email!");
      navigate("/verify-otp", { state: { email } });
    } catch (err) {
      alert("Failed to send OTP. Try again.");
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Forgot Password 🔑</h1>
        <p className="auth-subtext">
          Enter your registered email to receive the reset OTP.
        </p>

        <form className="auth-form" onSubmit={submit}>
          <div className="input-group">
            <span className="icon">📧</span>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button className="auth-btn">Send OTP</button>
        </form>

        <p className="auth-footer">
          Remember your password?{" "}
          <span className="auth-link" onClick={() => navigate("/login")}>
            Login
          </span>
        </p>
      </div>
    </div>
  );
}
