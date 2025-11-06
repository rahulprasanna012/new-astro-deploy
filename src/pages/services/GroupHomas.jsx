import React, { useState } from 'react';
import { motion } from 'framer-motion';
import BookingModal from '../../components/services/BookingModal';

const GroupHomas = () => {
  const [selectedHoma, setSelectedHoma] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const groupHomas = [
    {
      id: 'community-homa',
      title: 'Community Homa',
      description: 'For neighborhood harmony and collective wellbeing',
      benefits: [
        'Community peace and harmony',
        'Collective spiritual growth',
        'Environmental purification',
        'Social bonding and unity'
      ],
      duration: '3 hours',
      price: 15000,
      participants: '50-100 people',
      idealFor: 'Residential communities, housing societies',
      image: '/images/community-homa.jpg'
    },
    {
      id: 'corporate-homa',
      title: 'Corporate Homa',
      description: 'For business prosperity and workplace harmony',
      benefits: [
        'Business growth and success',
        'Workplace harmony',
        'Employee wellbeing',
        'Removes business obstacles'
      ],
      duration: '4 hours',
      price: 25000,
      participants: 'Company employees',
      idealFor: 'Businesses, corporate offices, startups',
      image: '/images/corporate-homa.jpg'
    },
    {
      id: 'family-homa',
      title: 'Family Homa',
      description: 'For family unity, health and prosperity',
      benefits: [
        'Family harmony and unity',
        'Health and wellbeing',
        'Removes family conflicts',
        'Prosperity and abundance'
      ],
      duration: '2.5 hours',
      price: 8000,
      participants: 'Family members',
      idealFor: 'Family gatherings, reunions, special occasions',
      image: '/images/family-homa.jpg'
    },
    {
      id: 'wedding-homa',
      title: 'Wedding Homa',
      description: 'Special homa for marital bliss and wedding ceremonies',
      benefits: [
        'Marital harmony and bliss',
        'Blessings for the couple',
        'Removes marital obstacles',
        'Long-lasting relationship'
      ],
      duration: '3 hours',
      price: 12000,
      participants: 'Wedding guests',
      idealFor: 'Weddings, engagements, marriage ceremonies',
      image: '/images/wedding-homa.jpg'
    },
    {
      id: 'festival-homa',
      title: 'Festival Homa',
      description: 'Special homas conducted during festivals',
      benefits: [
        'Enhanced festival blessings',
        'Community celebration',
        'Spiritual upliftment',
        'Cultural preservation'
      ],
      duration: '3 hours',
      price: 10000,
      participants: 'Festival participants',
      idealFor: 'Diwali, Navratri, Mahashivratri, etc.',
      image: '/images/festival-homa.jpg'
    },
    {
      id: 'custom-group-homa',
      title: 'Custom Group Homa',
      description: 'Tailored group homa for specific requirements',
      benefits: [
        'Completely customized',
        'Specific group intentions',
        'Flexible participation size',
        'Personalized guidance'
      ],
      duration: 'Custom',
      price: 20000,
      participants: 'Custom',
      idealFor: 'Special groups, organizations, unique requirements',
      image: '/images/custom-group-homa.jpg'
    }
  ];

  const handleBookNow = (homa) => {
    setSelectedHoma(homa);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Group Homas
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Collective fire rituals that bring communities together for shared spiritual growth and collective wellbeing. 
              Experience the power of group energy and collective consciousness.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Group Homas Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {groupHomas.map((homa, index) => (
            <motion.div
              key={homa.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                <span className="text-6xl text-white">👥</span>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {homa.title}
                </h3>
                <p className="text-gray-600 mb-4 text-sm">
                  {homa.description}
                </p>

                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Participants:</span>
                    <span className="font-semibold">{homa.participants}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Duration:</span>
                    <span className="font-semibold">{homa.duration}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold text-green-600">
                    ₹{homa.price}
                  </span>
                  <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    {homa.idealFor.split(',')[0]}
                  </span>
                </div>

                <button
                  onClick={() => handleBookNow(homa)}
                  className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-300"
                >
                  Book Group Homa
                </button>
              </div>
            </motion.div>
          ))}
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

export default GroupHomas;