import React from "react";
import { motion } from "framer-motion";

export default function HeroSection() {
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
      <motion.div
        className="relative text-center text-white max-w-2xl px-6"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <motion.p
          className="text-sm md:text-base mb-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          About Us

        </motion.p>

        <motion.h1
          className="text-2xl md:text-4xl font-bold leading-snug mb-4"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
        >
           Hitam Astro Academy – Recognized Vedic Astrology & Vedic Science Institute
        </motion.h1>

        <motion.p
          className="text-sm md:text-base"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          “Discover Hitam Astro Academy, a DPIIT-recognized institute dedicated to Vedic astrology and spiritual sciences. Led by Dr. Astro Acharya V S Hari Hara Sudan, we provide authentic courses, guidance, and wisdom to help you explore astrology and transform life through Vedic knowledge.
”
        </motion.p>
      </motion.div>
    </div>
  );
}
