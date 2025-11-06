import React from "react";
import { motion } from "framer-motion";

const CourseForm = () => {
  return (
    <div
      className="min-h-screen w-full bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://ik.imagekit.io/iufkpclvp/Hitam-astro/Group%201321314477.png')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content Section */}
      <motion.div
        className="flex flex-col md:flex-row items-center justify-center md:justify-start h-full px-4 md:px-10 relative z-10"
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.3 }}
      >
        {/* Left Column */}
        <div className="w-full md:w-1/2 flex flex-col items-center md:items-start mt-10 md:mt-12">
          {/* Heading */}
          <motion.h1
            className="text-white text-2xl sm:text-3xl md:text-4xl font-bold mb-6 md:mb-8 text-center md:text-left leading-snug"
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            Take Your Next Step <br />
            Towards <span className="text-green-500">Vedic Science</span>
          </motion.h1>

          {/* Form Box */}
          <motion.div
            className="bg-white/90 p-5 sm:p-6 md:p-8 rounded-xl shadow-lg w-full sm:w-[380px] md:w-[530px] h-auto"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <h2 className="text-gray-800 text-lg sm:text-xl md:text-2xl font-semibold mb-5 text-center md:text-left">
              Get the Course Details
            </h2>

            <form>
              {[
                { label: "Your Name", type: "text", placeholder: "Enter your name" },
                { label: "Your Email", type: "email", placeholder: "name@website.com" },
                { label: "Your Mobile Number", type: "text", placeholder: "+91 00000 00000" },
                { label: "Course of Interest", type: "select", options: ["-Select a course-"] },
                { label: "Address", type: "text", placeholder: "Enter your address" },
              ].map((field, index) => (
                <motion.div
                  key={index}
                  className="mb-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + index * 0.2, duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  <label className="text-sm text-gray-700 font-medium">{field.label}</label>
                  {field.type === "select" ? (
                    <select className="w-full p-2 sm:p-3 mt-2 rounded-md border focus:outline-none focus:ring-2 focus:ring-green-500">
                      {field.options.map((opt, i) => (
                        <option key={i}>{opt}</option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type={field.type}
                      placeholder={field.placeholder}
                      className="w-full p-2 sm:p-3 mt-2 rounded-md border focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  )}
                </motion.div>
              ))}

              <motion.p
                className="text-xs sm:text-sm text-gray-600 mb-4 text-center md:text-left leading-snug"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 1.6, duration: 1 }}
                viewport={{ once: true }}
              >
                By submitting this form, you acknowledge and agree to our Terms and
                Conditions and consent to receiving promotional calls and SMS messages.
              </motion.p>

              <motion.button
                type="submit"
                className="w-full bg-green-500 text-white py-2 sm:py-3 rounded-md hover:bg-green-600 text-sm sm:text-base"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.8, duration: 0.8 }}
                viewport={{ once: true }}
              >
                View all Courses
              </motion.button>
            </form>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default CourseForm;
