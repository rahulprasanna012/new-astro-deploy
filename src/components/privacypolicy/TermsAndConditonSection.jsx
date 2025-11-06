import React from "react";

export default function TermsAndConditionSection() {
  return (
    <div
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://ik.imagekit.io/iufkpclvp/Hitam-astro/Background.png?updatedAt=1758531537122')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative text-center text-white max-w-2xl px-6">
        <h1 className="text-2xl md:text-7xl font-bold leading-snug mb-4">
          Terms & Conditions
        </h1>
        <p className="text-sm md:text-base">
          By accessing and using Hitam Astro’s website and astrology services,
          you agree to comply with our Terms and Conditions. These terms outline
          the rules, responsibilities, and limitations that govern the use of
          our platform. Please read them carefully before proceeding. Continued
          use of our services indicates your acceptance of these terms.
        </p>
      </div>
    </div>
  );
}
