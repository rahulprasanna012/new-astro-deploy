import React, { useState } from 'react';
import { motion } from 'framer-motion';
import BookingModal from '../../components/services/BookingModal';
import profile from '../../assets/hari.png';
const Consultant = () => {
  const [selectedConsultation, setSelectedConsultation] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const consultationTypes = [
    {
      id: 'basic-consultation',
      title: 'Basic Consultation',
      description: 'General life guidance and basic problem analysis',
      duration: '30 minutes',
      price: 1500,
      includes: [
        'Basic horoscope analysis',
        'Current period predictions',
        'General life guidance',
        'Remedial suggestions'
      ],
      idealFor: 'General guidance, initial consultation'
    },
    {
      id: 'detailed-consultation',
      title: 'Detailed Consultation',
      description: 'Comprehensive life analysis with detailed predictions',
      duration: '60 minutes',
      price: 3000,
      includes: [
        'Detailed horoscope analysis',
        'Yearly predictions',
        'Career and finance guidance',
        'Relationship analysis',
        'Detailed remedial measures'
      ],
      idealFor: 'Career decisions, marriage, important life events'
    },
    {
      id: 'premium-consultation',
      title: 'Premium Consultation',
      description: 'In-depth analysis with personalized remedies',
      duration: '90 minutes',
      price: 5000,
      includes: [
        'Comprehensive life analysis',
        'Multiple year predictions',
        'Personalized gemstone recommendations',
        'Customized yantra and mantra guidance',
        'Follow-up support for 1 week'
      ],
      idealFor: 'Serious life issues, business decisions, spiritual growth'
    }
  ];

  const handleBookNow = (consultation) => {
    setSelectedConsultation(consultation);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-indigo-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Consult with Acharya
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Get personalized guidance from Dr. Astro Acharya V S Hari Hara Sudan. 
              With 25+ years of experience in Vedic sciences, get solutions for life's challenges.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {/* Acharya Profile */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-8">
              <img
                src={profile}
                alt="Dr Astro Acharya V S Hari Hara Sudan"
                className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-green-100"
              />
              <h2 className="text-xl font-bold text-center text-gray-900 mb-2">
                Dr Astro Acharya V S Hari Hara Sudan
              </h2>
              <p className="text-gray-600 text-sm text-center mb-4">
                Ph.D in Astrology | 25+ Years Experience
              </p>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-center">
                  <span className="text-green-600 mr-2">✓</span>
                  Vedic Astrology Expert
                </div>
                <div className="flex items-center">
                  <span className="text-green-600 mr-2">✓</span>
                  Palmistry & Numerology
                </div>
                <div className="flex items-center">
                  <span className="text-green-600 mr-2">✓</span>
                  Gemology Specialist
                </div>
                <div className="flex items-center">
                  <span className="text-green-600 mr-2">✓</span>
                  Life Coach & Counselor
                </div>
              </div>
            </div>
          </div>

          {/* Consultation Types */}
          <div className="lg:col-span-2">
            <div className="grid gap-6">
              {consultationTypes.map((consultation, index) => (
                <motion.div
                  key={consultation.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {consultation.title}
                      </h3>
                      <p className="text-gray-600 mb-4">
                        {consultation.description}
                      </p>
                      
                      <div className="mb-4">
                        <h4 className="font-semibold text-gray-900 mb-2">Includes:</h4>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {consultation.includes.map((item, idx) => (
                            <li key={idx}>• {item}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex items-center gap-4">
                        
                        <span className="text-gray-500">
                          Starting from
                        </span>
                        <span className="text-2xl font-bold text-green-600">
                          ₹{consultation.price}
                        </span>
                        
                      </div>
                    </div>

                    <div className="mt-4 md:mt-0 md:ml-6">
                      <button
                        onClick={() => handleBookNow(consultation)}
                        className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-300 whitespace-nowrap"
                      >
                        Book Consultation
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            What to Expect from Consultation
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">Preparation:</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Have your birth details ready (date, time, place)</li>
                <li>• Prepare specific questions or concerns</li>
                <li>• Be open and honest about your situation</li>
                <li>• Keep a notebook for important points</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">After Consultation:</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Receive detailed remedial measures</li>
                <li>• Get personalized recommendations</li>
                <li>• Follow-up support available</li>
                <li>• Implementation guidance provided</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        service={selectedConsultation}
      />
    </div>
  );
};

export default Consultant;