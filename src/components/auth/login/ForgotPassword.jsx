import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const ForgetPassword = () => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [formData, setFormData] = useState({
    otp: "",
    password: "",
    confirmPassword: "",
  });

  const navigate = useNavigate();

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/users/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok) {
        alert("OTP sent to your email.");
        setStep(2);
      } else {
        alert(data.message || "Failed to send OTP.");
      }
    } catch {
      alert("Server or network error.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleResetSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords don't match!");
      return;
    }
    setLoading(true);
    try {
      // IMPORTANT: send newPassword to match your backend
      const res = await fetch(`${import.meta.env.VITE_API_URL}/users/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          otp: formData.otp,
          newPassword: formData.password,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        alert("Password reset successful. Please login.");
        navigate("/login");
      } else {
        alert(data.message || "Reset failed.");
      }
    } catch {
      alert("Server or network error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-50 to-gray-100 relative overflow-hidden">
      {/* faint centered logo only */}
      <div className="absolute inset-0 bg-[url('/logo-bg.png')] bg-center bg-no-repeat bg-contain opacity-20" />

      {/* content (no white box) */}
      <div className="relative z-10 w-full max-w-md px-6 text-center">
        <h1 className="text-3xl font-semibold text-gray-900 mb-2">Reset password</h1>
        <p className="text-gray-600 mb-8">
          We will email you a link to reset your password.
        </p>

        <form
          onSubmit={step === 1 ? handleEmailSubmit : handleResetSubmit}
          className="flex flex-col space-y-4"
        >
          {step === 1 ? (
            <>
              <label htmlFor="email" className="text-left text-gray-800 font-medium">
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white/90 focus:outline-none focus:ring-2 focus:ring-green-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-gray-700 text-white hover:bg-gray-800 transition flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {loading && (
                  <span className="animate-spin inline-block w-4 h-4 rounded-full border-2 border-white border-t-transparent" />
                )}
                Send
              </button>
            </>
          ) : (
            <>
              <label className="text-left text-gray-800 font-medium">OTP</label>
              <input
                type="text"
                name="otp"
                placeholder="Enter OTP"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white/90 focus:outline-none focus:ring-2 focus:ring-green-500"
                value={formData.otp}
                onChange={handleChange}
                required
              />

              <label className="text-left text-gray-800 font-medium">New password</label>
              <input
                type="password"
                name="password"
                placeholder="Enter new password"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white/90 focus:outline-none focus:ring-2 focus:ring-green-500"
                value={formData.password}
                onChange={handleChange}
                required
              />

              <label className="text-left text-gray-800 font-medium">Confirm password</label>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Re-enter new password"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white/90 focus:outline-none focus:ring-2 focus:ring-green-500"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-gray-700 text-white hover:bg-gray-800 transition flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {loading && (
                  <span className="animate-spin inline-block w-4 h-4 rounded-full border-2 border-white border-t-transparent" />
                )}
                Reset
              </button>
            </>
          )}
        </form>

        <button
          onClick={() => navigate("/login")}
          className="mt-8 text-gray-700 hover:underline flex items-center gap-1 justify-center"
        >
          ← Back to Login
        </button>
      </div>
    </div>
  );
};

export default ForgetPassword;
