import React from "react";
import { motion } from "framer-motion";

const AstroProfile = () => {
  return (
    <motion.section
      className="flex justify-center items-center py-10"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="flex flex-col md:flex-row items-center max-w-6xl mx-auto px-4">
        {/* Profile Image */}
        <motion.div
          className="mb-8 md:mb-0"
          initial={{ opacity: 0, x: -120, scale: 0.9 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <img
            src="https://ik.imagekit.io/iufkpclvp/Hitam-astro/Stat%20Image.png"
            alt="Dr Astro Acharya V S Hari Hara Sudan"
            className="w-493 h-auto object-cover"
          />
        </motion.div>

        {/* Profile Text */}
        <motion.div
          className="md:ml-10 text-center md:text-left"
          initial={{ opacity: 0, x: 120 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-black">
            Dr Astro Acharya{" "}
            <span className="font-semibold text-green-600">
              V S Hari Hara Sudan
            </span>
          </h2>
          
          <p className="text-lg mt-4 text-gray-800 text-justify">
            Dr. V. S. Hari Hara Sudan is a renowned fourth-generation Vedic
            astrologer and the visionary founder of the BBM Celestial Brasswood
            Group of Companies. With over 25 years of professional experience,
            he has earned global recognition for his deep expertise in Vedic
            Astrology, Numerology, Palmistry, Gemology, Life Coaching, and
            Nameology. A former IT professional turned spiritual mentor, Dr.
            Hari’s journey reflects a perfect blend of modern intellect and
            ancient wisdom. Holding a Ph.D. in Astrology, he has dedicated his
            life to promoting authentic Vedic sciences through consultations,
            education, and holistic wellness products. Today, he guides
            thousands of students and clients worldwide, helping them achieve
            clarity, balance, and success through the power of astrology and
            self-awareness.
          </p>

          <motion.a
            href="#"
            className="mt-6 inline-block bg-green-600 text-white py-2 px-6 rounded-md text-lg font-semibold hover:bg-green-700 transition"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.6,
              type: "spring",
              stiffness: 120,
            }}
            viewport={{ once: true }}
          >
            Read More
          </motion.a>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default AstroProfile;
