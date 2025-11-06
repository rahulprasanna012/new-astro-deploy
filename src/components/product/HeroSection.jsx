import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion"; // ✅ Import motion for animation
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
          initial={{ opacity: 0, y: 40 }} // Start faded & slightly below
          animate={{ opacity: 1, y: 0 }} // Fade in and move up
          transition={{ duration: 1, ease: "easeOut" }} // Smooth transition
        >
          <motion.h1
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight drop-shadow"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 1 }}
          >
            Unlock Your Destiny <br /> with Trusted Astrology Products
          </motion.h1>

          <motion.p
            className="mt-6 text-sm sm:text-base text-gray-200"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Discover authentic gemstones, personalized astrology reports,
            Vastu items, and spiritual remedies — all curated to bring balance,
            positivity, and prosperity into your life.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            {/* ✅ Button linking to shop/blogs page */}
            <Link
              to="/blogs"
              className="bg-yellow-400 text-black font-semibold px-8 py-3 rounded-2xl hover:bg-yellow-300 transition"
            >
              Shop Remedies
            </Link>

            {/* ✅ Button linking to help page */}
            <Link
              to="/help"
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
