import React from "react";
import pageHeaders from "../../utils/pageHeaders.json";
import cartBg from "../../assets/Cart-Bg.png"; 

export default function PageHeader({ page, className = "" }) {
  // Find config by page name
  const config = pageHeaders.find((p) => p.page === page);

  if (!config) return null;

  return (
    <header
      className={`w-full overflow-hidden relative ${className}`}
      style={{ height: config.height }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-center bg-cover"
        style={{ backgroundImage: `url(${cartBg})` }}
      />

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Title */}
      <div className="relative z-10 h-full flex items-center px-6 md:px-8">
        <h1 className="text-white text-xl md:text-6xl font-semibold">
          {config.title}
        </h1>
      </div>
    </header>
  );
}
