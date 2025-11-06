import React from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/logoicon.png";
import logo_text from "../../assets/logo_text.png";

export default function AuthLanding() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-green-100 to-white p-6">
      {/* Logo */}
      <img src={logo} alt="Logo" className="w-[122px] h-[115px] mb-4" />

      {/* Brand Name */}
      <img src={logo_text} alt="Logo_text" className="h-[47px] w-[400px] mb-3" />

      {/* Subtitle */}
      <p className="font-sans font-normal text-base leading-[160%] tracking-[0px] text-center align-middle text-[#131D12] mt-2 max-w-md p-4 rounded">
        Join over 10,000 Consumers over the World and enjoy Our services
      </p>

      {/* Call to Action */}
      <Link
        to="/signup"
        className="mt-3 bg-[#018002] text-white font-semibold px-6 py-3 rounded-[10px] w-[343px] h-[60px] flex items-center justify-center"
      >
        Create an account
      </Link>


      {/* Secondary Action */}
      <p className="mt-2 text-[#131D12] font-normal text-sm">
        Already have an account?{" "}
        <Link to="/login" className="text-[#131D12] font-semibold">
          Log in
        </Link>
      </p>
    </div>
  );
}
