import React, { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import "./Styles.css";

export default function VerifyOtp() {
  const loc = useLocation();
  const navigate = useNavigate();
  const email = loc.state?.email;

  const [otp, setOtp] = useState("");

  async function submit(e) {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:9001/api/auth/verify-otp", {
        email,
        otp,
      });

      if (res.data.ok) {
        alert("OTP Verified!");
        navigate("/reset-password", { state: { email } });
      } else {
        alert(res.data.msg || "Invalid OTP");
      }
    } catch {
      alert("Error verifying OTP");
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Verify OTP 🔐</h1>
        <p className="auth-subtext">
          Enter the 6-digit code sent to <b>{email}</b>.
        </p>

        <form className="auth-form" onSubmit={submit}>
          <div className="input-group">
            <span className="icon">🔢</span>
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
            />
          </div>

          <button className="auth-btn">Verify</button>
        </form>

        <p className="auth-footer">
          Didn't receive OTP?{" "}
          <span className="auth-link" onClick={() => navigate("/forgot-password")}>
            Resend
          </span>
        </p>
      </div>
    </div>
  );
}
