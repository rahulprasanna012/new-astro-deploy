import React, { useState } from 'react';
import { motion } from 'framer-motion';
import BookingModal from '../../components/services/BookingModal';

const IndividualHomas = () => {
  const [selectedHoma, setSelectedHoma] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const homaTypes = [
    {
      id: 'ganapati-homa',
      title: 'Ganapati Homa',
      description: 'Removes obstacles and brings success in new ventures',
      benefits: [
        'Removes obstacles and hurdles',
        'Brings success in new ventures',
        'Enhances wisdom and knowledge',
        'Improves financial prosperity'
      ],
      duration: '1.5 hours',
      price: 3500,
      idealFor: 'New beginnings, business ventures, education',
      image: '/images/ganapati-homa.jpg'
    },
    {
      id: 'navgraha-homa',
      title: 'Navgraha Homa',
      description: 'Balances all nine planets for overall life harmony',
      benefits: [
        'Balances all nine planets',
        'Removes planetary doshas',
        'Improves overall life harmony',
        'Enhances health and relationships'
      ],
      duration: '2 hours',
      price: 5000,
      idealFor: 'Planetary issues, health problems, relationship issues',
      image: '/images/navgraha-homa.jpg'
    },
    {
      id: 'sudarshan-homa',
      title: 'Sudarshan Homa',
      description: 'Powerful protection from negative energies and enemies',
      benefits: [
        'Protection from negative energies',
        'Removes black magic effects',
        'Destroys enemies and obstacles',
        'Brings peace and stability'
      ],
      duration: '2 hours',
      price: 4500,
      idealFor: 'Protection, legal issues, enemy problems',
      image: '/images/sudarshan-homa.jpg'
    },
    {
      id: 'lakshmi-homa',
      title: 'Lakshmi Homa',
      description: 'Attracts wealth, prosperity and financial abundance',
      benefits: [
        'Attracts wealth and prosperity',
        'Removes financial obstacles',
        'Enhances business growth',
        'Brings financial stability'
      ],
      duration: '1.5 hours',
      price: 4000,
      idealFor: 'Financial growth, business success, wealth attraction',
      image: '/images/lakshmi-homa.jpg'
    },
    {
      id: 'mahamrityunjaya-homa',
      title: 'Mahamrityunjaya Homa',
      description: 'For longevity, health and protection from fatal diseases',
      benefits: [
        'Promotes longevity and health',
        'Protection from fatal diseases',
        'Removes fear of death',
        'Enhances vitality and energy'
      ],
      duration: '2 hours',
      price: 5500,
      idealFor: 'Health issues, longevity, serious illnesses',
      image: '/images/mahamrityunjaya-homa.jpg'
    },
    {
      id: 'custom-homa',
      title: 'Custom Homa',
      description: 'Personalized homa for specific needs and requirements',
      benefits: [
        'Completely personalized',
        'Specific mantra chanting',
        'Tailored to your needs',
        'Flexible timing and duration'
      ],
      duration: 'Custom',
      price: 6000,
      idealFor: 'Specific requirements, special occasions',
      image: '/images/custom-homa.jpg'
    }
  ];

  const handleBookNow = (homa) => {
    setSelectedHoma(homa);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-green-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Individual Homas
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Personalized fire rituals conducted specifically for your unique needs and spiritual growth. 
              Each homa is tailored to address specific life challenges and spiritual aspirations.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Homas Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {homaTypes.map((homa, index) => (
            <motion.div
              key={homa.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              <div className="h-48 bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center">
                <span className="text-6xl text-white">🔥</span>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {homa.title}
                </h3>
                <p className="text-gray-600 mb-4 text-sm">
                  {homa.description}
                </p>

                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Benefits:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {homa.benefits.slice(0, 2).map((benefit, idx) => (
                      <li key={idx}>• {benefit}</li>
                    ))}
                    {homa.benefits.length > 2 && (
                      <li className="text-green-600">+ {homa.benefits.length - 2} more benefits</li>
                    )}
                  </ul>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-2xl font-bold text-green-600">
                      ₹{homa.price}
                    </span>
                    <span className="text-sm text-gray-500 block">
                      {homa.duration}
                    </span>
                  </div>
                  <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    {homa.idealFor.split(',')[0]}
                  </span>
                </div>

                <button
                  onClick={() => handleBookNow(homa)}
                  className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-300"
                >
                  Book This Homa
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            About Individual Homas
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-3">What to Expect:</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Personalized mantras and rituals</li>
                <li>• One-on-one guidance from experienced priest</li>
                <li>• Flexible scheduling according to your convenience</li>
                <li>• Detailed explanation of the ritual process</li>
                <li>• Post-homa guidance and recommendations</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3">Preparation:</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Maintain purity and cleanliness</li>
                <li>• Wear traditional attire if possible</li>
                <li>• Keep an open and receptive mindset</li>
                <li>• Have specific intentions ready</li>
                <li>• Arrive 15 minutes before scheduled time</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        service={selectedHoma}
      />
    </div>
  );
};

export default IndividualHomas;