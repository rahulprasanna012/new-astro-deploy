import React from "react";
import { motion } from "framer-motion";

const WhatWeDo = () => {
  return (
    <motion.section
      className="py-16 px-6 bg-white"
      initial={{ opacity: 0, scale: 0.8, y: 100 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="max-w-7xl mx-auto text-center">
        <motion.h2
          className="text-4xl font-bold text-black-500 mb-6"
          initial={{ opacity: 0, x: -200, rotate: -10 }}
          whileInView={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ delay: 0.3, duration: 1, ease: "backOut" }}
          viewport={{ once: true }}
        >
          What do <span className="text-green-500">We DO?</span>
        </motion.h2>

        <motion.p
          className="text-lg text-gray-700 max-w-3xl mx-auto text-justify"
          initial={{ opacity: 0, x: 200 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          At Hitam Astro, we offer certified online astrology courses designed
          to help individuals master the Vedic sciences and build a rewarding
          career in the spiritual and wellness field. Our platform provides
          expert-led training in Vedic Astrology, Numerology, Palmistry, and
          Vastu, blending traditional wisdom with modern digital learning.
          Through flexible, interactive classes and practical guidance, we
          empower students to become skilled astrologers, consultants, and
          entrepreneurs. As a DPIIT-recognized startup, Hitam Astro is committed
          to delivering quality education, fostering self-employment
          opportunities, and promoting the authentic study of astrology across
          India and beyond.
        </motion.p>
      </div>
    </motion.section>
  );
};

export default WhatWeDo;
