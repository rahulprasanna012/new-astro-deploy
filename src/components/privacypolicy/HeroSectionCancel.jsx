import React from "react";

export default function HeroSectionCancel() {
  return (
    <div
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: "url('https://ik.imagekit.io/iufkpclvp/Hitam-astro/Background.png?updatedAt=1758531537122')", // put bg image in public/bg.png
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative text-center text-white max-w-2xl px-6">
         <h1 className="text-2xl md:text-7xl font-bold leading-snug mb-4">
          Cancelation Policy 
        </h1>
         <p className="text-sm md:text-base">
          Read Hitam Astro’s Cancelation Policy to understand how we collect, use, and protect your personal information. We ensure data security, confidentiality, and transparency in delivering our astrology services.
        </p>
      </div>
    </div>
  );
}
