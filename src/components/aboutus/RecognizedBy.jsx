import React from "react";
import { motion } from "framer-motion";

const RecognizedBy = () => {
  return (
    <motion.section
      className="relative py-16 px-6 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url('https://ik.imagekit.io/iufkpclvp/Hitam-astro/Promotion.png?updatedAt=1758537288488')`,
      }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.3 }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between text-white">
        {/* Text Content */}
        <motion.div
          className="md:w-1/2 text-center md:text-left mb-10 md:mb-0"
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-4">
            RECOGNIZED BY <br />
            THE GOVERNMENT OF INDIA (DPIIT)
          </h2>
          <p className="text-base md:text-lg text-gray-100 leading-relaxed">
            As a DPIIT-recognized startup, Hitam Astro is officially certified by the Government of India under the Startup India initiative, reinforcing our credibility and commitment to innovation. This recognition empowers us to offer educational excellence and enables access to special benefits such as tax incentives, regulatory ease, and enhanced opportunities in public procurement. Join us with confidence, knowing that you’re partnering with a trusted, government-endorsed institution in the field of Vedic sciences.
          </p>
        </motion.div>

        {/* Certificate Image */}
        <motion.div
          className="md:w-1/2 flex justify-center"
          initial={{ opacity: 0, x: 100, scale: 0.9 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ delay: 0.3, duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <img
            src="https://ik.imagekit.io/iufkpclvp/Hitam-astro/image%2063.png?updatedAt=1758537287056"
            alt="Certificate of Recognition"
            className="w-80 md:w-96 rounded-lg shadow-2xl border border-white/10"
          />
        </motion.div>
      </div>
    </motion.section>
  );
};

export default RecognizedBy;
