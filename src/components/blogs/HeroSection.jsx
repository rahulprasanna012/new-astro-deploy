import React, { useEffect, useState } from "react";

export default function HeroSection() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimate(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      {/* Background layer (handles the scale) */}
      <div
        className={`absolute inset-0 bg-cover bg-center transition-transform duration-[4000ms] will-change-transform ${
          animate ? "scale-105" : "scale-100"
        }`}
        style={{
          backgroundImage:
            "url('https://ik.imagekit.io/iufkpclvp/Hitam-astro/Background.png?updatedAt=1758531537122')",
        }}
        aria-hidden
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" aria-hidden />

      {/* Content */}
      <div
        className={`relative z-10 flex min-h-screen items-center justify-center px-6`}
      >
        <div
          className={`text-center text-white max-w-2xl transition-all duration-1000 transform ${
            animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-sm md:text-base mb-3">
            Vedic Astrology Insights, Mahadasha & Life Predictions – Hitam Astro
          </p>

          <h1 className="text-2xl md:text-4xl font-bold leading-snug mb-4">
            Astrology Blog
          </h1>

          <p className="text-sm md:text-base">
            Read the Hitam Astro blog for authentic insights on Vedic astrology,
            Mahadasha effects, career and financial forecasts, relationship
            predictions, and wellness guidance.
          </p>
        </div>
      </div>
    </section>
  );
}
