import React from 'react';
import logo from "../../assets/auth/overlay_img.png";

const AuthBackground = ({ children }) => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-green-100 to-white relative overflow-hidden p-6">
      {/* Circle with blurred effect for the logo */}
      <div className="absolute h-auto w-full md:h-full md:w-auto">
        <img src={logo} alt="logo" className="w-full h-full object-cover" />
      </div>

      {/* Main content container, placed above the circle */}
      <div className="relative z-10 w-full max-w-md rounded-xl p-6">
        {children}
      </div>
       <div className="absolute bottom-6 text-xs text-gray-600 text-center px-4">
        By using Hitam Astro, you agree to the <br />
        <a href="" className="text-black-600 hover:underline">Terms</a> and{' '}
        <a href="" className="text-black-600 hover:underline">Privacy Policy</a>.
      </div>
    </div>
  );
};

export default AuthBackground;