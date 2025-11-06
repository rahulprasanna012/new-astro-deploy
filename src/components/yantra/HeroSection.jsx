import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion"; // ✅ Animation
import BgImage from "../../assets/product/Bg-1.png";

const HeroSection = () => {
  return (
    <div
      className="min-h-screen w-full bg-black/70 text-white flex items-center justify-center text-center overflow-hidden"
      style={{
        backgroundImage: `url(${BgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="min-h-screen bg-black/45 flex items-center justify-center w-full px-6">
        <motion.div
          className="max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {/* ✅ Heading Section */}
          <motion.h1
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight drop-shadow"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 1 }}
          >
            Unlock Your Destiny <br /> with Sacred Yantras
          </motion.h1>

          {/* ✅ Subtext */}
          <motion.p
            className="mt-6 text-sm sm:text-base text-gray-200"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Discover powerful, energized Yantras that attract prosperity, success, health,
            protection, and spiritual growth. From Shri Yantra to Kuber and Vastu Yantras —
            each one is meticulously crafted to balance cosmic energies and bring harmony into your life.
          </motion.p>

          {/* ✅ Buttons Section */}
          <motion.div
            className="mt-10 flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            {/* ✅ Button 1: Shop Yantras */}
            <Link
              to="/products"
              className="bg-yellow-400 text-black font-semibold px-8 py-3 rounded-2xl hover:bg-yellow-300 transition"
            >
              Shop Yantras
            </Link>

            {/* ✅ Button 2: Consult Astrologer */}
            <Link
              to="/consult"
              className="border border-white text-white px-8 py-3 rounded-2xl hover:bg-white/10 transition"
            >
              Consult an Astrologer
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default HeroSection;
