import React, { useEffect, useState } from "react";
import { EyeIcon, EyeSlashIcon, CheckCircleIcon } from "@heroicons/react/24/solid";

const CreatePassword = ({ nextStep, prevStep, email }) => {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [progressWidth, setProgressWidth] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const passwordValidation = {
    length: password.length >= 8,
    number: /\d/.test(password),
    symbol: /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]+/.test(password),
  };

  useEffect(() => {
    const validCriteria = Object.values(passwordValidation).filter(Boolean).length;
    setProgressWidth((validCriteria / 3) * 100);
  }, [password]);

  const isButtonDisabled = !(passwordValidation.length && passwordValidation.number && passwordValidation.symbol);

  const renderValidationIcon = (isValid) =>
    isValid ? <CheckCircleIcon className="w-5 h-5 text-green-500" /> : <div className="w-5 h-5 rounded-full border border-gray-400"></div>;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isButtonDisabled) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/users/create-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const data = await response.json();
        setError(data.message || "Failed to create password");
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
        <h1 className="text-2xl font-semibold text-gray-900">Create your password 3 / 3</h1>
        <div className="flex justify-center mt-2 space-x-2">
          <div className="h-1 w-8 bg-[#018002] rounded-full"></div>
          <div className="h-1 w-8 bg-[#018002] rounded-full"></div>
          <div className="h-1 w-8 bg-[#018002] rounded-full"></div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-8">
        <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
        <div className="relative mt-1">
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full h-[48px] px-4 py-2 border border-gray-300 rounded-md focus:ring-[#018002] focus:border-[#018002] transition pr-10 bg-[#FFFFFE]"
            placeholder="Enter password"
            disabled={loading}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
            disabled={loading}
          >
            {showPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
          </button>
        </div>

        <div className="mt-2 h-1 w-full bg-gray-200 rounded-full">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${progressWidth}%`,
              backgroundColor:
                progressWidth < 34 ? "#D62C01" : // red for <33%
                progressWidth < 67 ? "#FAAE16" : // yellow for 33-65%
                "#018002",                      // green for 66-100%
            }}
          ></div>
        </div>

        <div className="mt-4 space-y-2 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            {renderValidationIcon(passwordValidation.length)}
            <span>8 characters minimum</span>
          </div>
          <div className="flex items-center gap-2">
            {renderValidationIcon(passwordValidation.number)}
            <span>a number</span>
          </div>
          <div className="flex items-center gap-2">
            {renderValidationIcon(passwordValidation.symbol)}
            <span>one symbol minimum</span>
          </div>
        </div>

        {error && <p className="mt-2 text-red-600 text-center">{error}</p>}

        <button
          type="submit"
          className={`w-full mt-6 h-[48px] font-semibold rounded-md transition ${
            isButtonDisabled || loading 
              ? "bg-gray-400 text-white cursor-not-allowed" 
              : "bg-[#018002] hover:bg-[#016501] text-white"
          }`}
          disabled={isButtonDisabled || loading}
        >
          {loading ? "Saving..." : "Continue"}
        </button>
      </form>
      <button onClick={prevStep} className="mt-4 text-sm text-gray-500 hover:text-gray-700 block" disabled={loading}>
        &larr; Back
      </button>
    </div>
  );
};

export default CreatePassword;
