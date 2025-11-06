import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion"; 
import BgImage from "../../assets/product/Bg-1.png";
import PredictionForm from "../product/PredictionForm.jsx";

const HeroSection = () => {
  return (
    <div
      className="relative min-h-screen w-full text-white overflow-hidden flex items-center justify-center"
      style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.7)), url(${BgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Content Wrapper */}
      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        
        {/* Left Content (Text + CTA) */}
        <motion.div
          className="flex-1 max-w-2xl text-center lg:text-left mb-12 lg:mb-0 lg:pr-8 xl:pr-12"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            className="inline-flex items-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <span className="text-sm font-medium text-yellow-400">✨ Exclusive Life Insights</span>
          </motion.div>

          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-white"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Discover Your{" "}
            <span className="bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">
              Life's Journey
            </span>
          </motion.h1>

          <motion.p
            className="text-xl sm:text-2xl text-white mb-8 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Unlock your <span className="text-yellow-400 font-semibold">Exclusive Life Kundali Report</span> with personalized predictions for the year ahead.
          </motion.p>

          <motion.p
            className="text-lg text-white mb-10 max-w-2xl leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Gain deeper insights into your relationships, career, health, and personal growth through ancient wisdom and modern analysis.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 items-center lg:items-start mb-8 lg:mb-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <Link
              to="/blogs"
              className="group relative bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold px-8 py-4 rounded-2xl hover:from-yellow-500 hover:to-orange-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl shadow-yellow-500/25 hover:shadow-yellow-500/40"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Explore Insights
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </Link>

            <Link
              to="/about"
              className="group border-2 border-white text-white font-semibold px-8 py-4 rounded-2xl hover:bg-gray-100 hover:border-gray-700 backdrop-blur-sm transition-all duration-300 transform hover:scale-105"
            >
              Learn More
            </Link>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            className="mt-8 lg:mt-12 flex flex-col sm:flex-row items-center gap-6 lg:gap-8 text-sm text-gray-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
          >
            <div className="flex items-center gap-4">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((item) => (
                  <div key={item} className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full border-2 border-white"></div>
                ))}
              </div>
              <span className="text-white">10,000+ Happy Users</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex text-yellow-500">
                {"★".repeat(5)}
              </div>
              <span className="text-white">4.9/5 Rating</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Side (Prediction Form) */}
        <motion.div
          className="flex-1 w-full max-w-md lg:max-w-lg xl:max-w-xl lg:pl-8 xl:pl-12"
          initial={{ opacity: 0, x: 60, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            className="relative w-full"
            whileHover={{ y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            {/* Card Glow Effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-3xl blur opacity-30 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            
            {/* Form Container */}
            <div className="relative bg-white/90 backdrop-blur-xl border border-white/30 rounded-3xl p-6 sm:p-8 shadow-2xl w-full">
              <div className="mb-6 text-center">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  Get Your Free Report
                </h3>
                <p className="text-gray-600 text-sm">
                  Enter your details to unlock personalized insights
                </p>
              </div>
              
              {/* Prediction Form with proper spacing */}
              <div className="space-y-6">
                <PredictionForm />
              </div>
              
              {/* Form Footer */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-xs text-gray-500 text-center">
                  🔒 Your information is secure and confidential
                </p>
              </div>
            </div>
          </motion.div>

          {/* Additional Info Card */}
          <motion.div
            className="mt-6 bg-white/80 backdrop-blur-sm border border-white/30 rounded-2xl p-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-6 h-6 bg-green-500/20 rounded-full flex items-center justify-center">
                <svg className="w-3 h-3 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-gray-600">
                  <span className="font-semibold">Instant Analysis</span> - Get your comprehensive report in minutes
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <div className="flex flex-col items-center gap-2 text-white">
          <span className="text-sm">Scroll to explore</span>
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <motion.div
              className="w-1 h-3 bg-white rounded-full mt-2"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default HeroSection;