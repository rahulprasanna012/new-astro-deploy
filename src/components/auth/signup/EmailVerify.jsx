import React, { useState } from "react";

const EmailVerify = ({ nextStep, prevStep, email }) => {
  const [code, setCode] = useState(["", "", "", "", ""]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e, idx) => {
    const val = e.target.value;
    if (/^\d?$/.test(val)) {
      const newCode = [...code];
      newCode[idx] = val;
      setCode(newCode);
      if (val && idx < code.length - 1) document.getElementById(`code-${idx + 1}`).focus();
    }
  };

  const isCodeComplete = code.every((c) => c !== "");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isCodeComplete) return;

    setLoading(true);
    setError(null);

    const fullCode = code.join("");

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/users/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code: fullCode }),
      });

      if (!response.ok) {
        const data = await response.json();
        setError(data.message || "OTP verification failed");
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
        <h1 className="text-2xl font-semibold text-gray-900">Verify your email 2 / 3</h1>
        <div className="flex justify-center mt-2 space-x-2">
          <div className="h-1 w-8 bg-[#018002] rounded-full"></div>
          <div className="h-1 w-8 bg-[#018002] rounded-full"></div>
          <div className="h-1 w-8 bg-[#404040] rounded-full"></div>
        </div>
      </div>

      <p className="mt-4 text-center text-gray-600">
        Enter the 5-digit code sent to <strong>{email}</strong>
      </p>

      <form onSubmit={handleSubmit} className="mt-4 flex justify-center gap-2">
        {code.map((c, idx) => (
          <input
            key={idx}
            id={`code-${idx}`}
            type="text"
            maxLength="1"
            value={c}
            onChange={(e) => handleChange(e, idx)}
            className="w-12 h-12 text-center text-2xl border border-[#9EA1A8] rounded-md focus:ring-[#018002] focus:border-[#018002] bg-[#FFFFFE]"
            disabled={loading}
          />
        ))}
      </form>

      {error && <p className="mt-2 text-center text-red-600">{error}</p>}

      <button
        type="submit"
        onClick={handleSubmit}
        disabled={!isCodeComplete || loading}
        className={`w-full mt-6 h-[48px] font-semibold rounded-md transition ${
          isCodeComplete && !loading
            ? "bg-[#018002] hover:bg-[#016501] text-white"
            : "bg-[#7C837D] text-white cursor-not-allowed"
        }`}
      >
        {loading ? "Verifying..." : "Verify email"}
      </button>
    </div>
  );
};

export default EmailVerify;
