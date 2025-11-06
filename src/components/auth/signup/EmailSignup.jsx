import React, { useState } from "react";

const EmailSignup = ({ nextStep, prevStep, email, setEmail }) => {
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValidEmail(email)) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/users/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) {
        const data = await response.json();
        setError(data.message || "Failed to send OTP");
        setLoading(false);
        return;
      }

      setLoading(false);
      nextStep();

    } catch (err) {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="text-center">
        <h1 className="text-[20px] font-bold text-[#000000]">Add your email 1 / 3</h1>
        <div className="flex justify-center mt-2 space-x-2">
          <div className="h-1 w-8 bg-[#018002] rounded-full"></div>
          <div className="h-1 w-8 bg-[#404040] rounded-full"></div>
          <div className="h-1 w-8 bg-[#404040] rounded-full"></div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-8">
        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="example@example.com"
          className="w-full h-[48px] px-4 py-2 bg-[#FFFFFE] border border-gray-300 rounded-md focus:ring-[#018002] focus:border-[#018002] mt-1"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={loading}
          required
        />
        {error && <p className="mt-2 text-red-600">{error}</p>}
        <button
          type="submit"
          disabled={!isValidEmail(email) || loading}
          className={`w-full mt-6 h-[48px] font-semibold rounded-md transition ${
            isValidEmail(email) && !loading
              ? "bg-[#018002] hover:bg-[#016501] text-white"
              : "bg-[#7C837D] text-white cursor-not-allowed"
          }`}
        >
          {loading ? "Creating..." : "Create an account"}
        </button>
      </form>
    </div>
  );
};

export default EmailSignup;
