// LoginForm.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import Cookie from "js-cookie";

const LoginForm = ({ prevStep, nextStep, email, setEmail }) => {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isFormValid = isValidEmail(email) && password.length >= 6;

  const saveReadableToken = (token) => {
    if (token) {
      Cookie.set("token", token, {
        expires: 7,
        path: "/",
        sameSite: "Lax",
        secure: window.location.protocol === "https:",
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid) return;
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/users/login`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include", // <--- Key for sending/receiving cookies!
          body: JSON.stringify({ email, password }),
        }
      );

      // If backend returns a readable token, store it (optional, for Bearer flows)
      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Login failed");
        setLoading(false);
        return;
      }

      // Save readable token if present (optional)
      saveReadableToken(data.token);

      setLoading(false);
      setLoggedIn(true);
    } catch (err) {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  };

  if (loggedIn) {
    return (
      <div className="text-center mt-8">
        <h2 className="text-green-600 mb-4">Login successful!</h2>
        <Link to="/" className="underline text-blue-600 hover:text-blue-800">
          Go to Home
        </Link>
      </div>
    );
  }

  return (
    <div>
      <button onClick={prevStep} className="mt-4 text-sm text-black block" disabled={loading}>
        &larr; Back
      </button>
      <div className="text-center">
        <h1 className="text-[20px] font-bold text-[#000000]">Log into account</h1>
      </div>
      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full h-[48px] px-4 border border-gray-300 rounded-md focus:ring-[#018002] focus:border-[#018002] bg-[#FFFFFE]"
          disabled={loading}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full h-[48px] px-4 border border-gray-300 rounded-md focus:ring-[#018002] focus:border-[#018002] bg-[#FFFFFE]"
          disabled={loading}
          required
        />
        {error && <p className="text-red-600">{error}</p>}
        <button
          type="submit"
          disabled={!isFormValid || loading}
          className={`w-full h-[48px] font-semibold rounded-md transition ${
            isFormValid && !loading ? "bg-[#018002] hover:bg-[#016501] text-white" : "bg-gray-400 text-white cursor-not-allowed"
          }`}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
      <p className="mt-4 text-center text-black">
        <button onClick={nextStep} className="underline hover:text-green-700" disabled={loading}>
          Forgot Password?
        </button>
      </p>
    </div>
  );
};

export default LoginForm;
