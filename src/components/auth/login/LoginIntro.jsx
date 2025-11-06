import React from "react";
import { useNavigate } from "react-router-dom";
import DirectLogin from "../DirectLogin";

const LoginIntro = ({ nextStep }) => {
  const navigate = useNavigate();

  return (
    <>
      <h1 className="text-2xl font-bold text-gray-900 text-center">
        Log into account
      </h1>
      <p className="text-center text-[#131D12] mt-4 text-lg">Welcome Back</p>

      <div className="mt-6">
        <button
          type="button"
          onClick={nextStep}
          className="w-full inline-flex items-center justify-center gap-3 bg-[#018002] hover:bg-[#016501] text-white font-semibold text-base h-[48px] rounded-md"
        >
          Continue with email
        </button>
      </div>

      <div className="flex items-center gap-3 mt-4">
        <div className="flex-1 h-px bg-gray-300" />
        <span className="text-lg font-semibold text-[#131D12]">or</span>
        <div className="flex-1 h-px bg-gray-300" />
      </div>

      {/* Social logins */}
      <div className="mt-4">
        <DirectLogin />
      </div>

      <div className="mt-6 text-center">
        <p className="text-gray-800 text-sm">
          Don’t have an account?{" "}
          <button
            type="button"
            onClick={() => navigate("/signup")}
            className="text-[#018002] font-semibold underline hover:text-[#016501]"
          >
            Register
          </button>
        </p>
      </div>
    </>
  );
};

export default LoginIntro;
