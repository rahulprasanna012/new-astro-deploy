import React from "react";
import { CheckBadgeIcon } from "@heroicons/react/24/solid";
import { Link } from "react-router-dom";

const SignupSuccess = () => {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative w-16 h-16 rounded-full bg-[#E5F8E5] flex items-center justify-center">
        <CheckBadgeIcon className="w-10 h-10 text-[#018002]" />
      </div>
      <h1 className="mt-6 text-2xl font-semibold text-gray-900">Your account was successfully created!</h1>
      <p className="mt-2 text-gray-600">Only one click to explore online education.</p>
      <Link to="/login" className="w-full mt-6 h-[48px] inline-flex items-center justify-center bg-[#018002] hover:bg-[#016501] text-white font-semibold rounded-md">Log in</Link>
    </div>
  );
};

export default SignupSuccess;
