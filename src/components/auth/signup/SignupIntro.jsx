import React from "react";
import DirectLogin from "../DirectLogin";

const SignupIntro = ({ nextStep }) => {
  return (
    <>
      <h1 className="text-2xl font-bold text-gray-900 text-center">Create new account</h1>
      <p className="text-center text-[#131D12] mt-4 text-lg">
        Begin with creating new free account. This helps you keep your learning way easier.
      </p>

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
        <div className="flex-1 h-px" />
        <span className="text-lg font-semibold text-[#131D12]">or</span>
        <div className="flex-1 h-px" />
      </div>
      <DirectLogin />
    </>
  );
};

export default SignupIntro;
