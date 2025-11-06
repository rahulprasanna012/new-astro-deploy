import React, { useEffect, useState } from 'react';

const zodiacData = [
  { name: 'ARIES', desc: 'Bold, fiery, and determined.', image: 'https://ik.imagekit.io/iufkpclvp/Hitam-astro/Outline.png' },
  { name: 'TAURUS', desc: 'Patient, loyal, and grounded.', image: 'https://ik.imagekit.io/iufkpclvp/Hitam-astro/taurus-horoscope-astrology-zodiac.png' },
  { name: 'GEMINI', desc: 'Curious, adaptable, and witty.', image: 'https://ik.imagekit.io/iufkpclvp/Hitam-astro/gemini-horoscope-astrology-zodiac.png' },
  { name: 'CANCER', desc: 'Emotional, nurturing, and protective.', image: 'https://ik.imagekit.io/iufkpclvp/Hitam-astro/cancer-horoscope-astrology-zodiac.png' },
  { name: 'LEO', desc: 'Confident, creative, and proud.', image: 'https://ik.imagekit.io/iufkpclvp/Hitam-astro/leo-horoscope-astrology-zodiac.png' },
  { name: 'VIRGO', desc: 'Analytical, practical, and loyal.', image: 'https://ik.imagekit.io/iufkpclvp/Hitam-astro/virgo-horoscope-astrology-zodiac.png' },
  { name: 'LIBRA', desc: 'Charming, fair, and balanced.', image: 'https://ik.imagekit.io/iufkpclvp/Hitam-astro/libra_3149164.png' },
  { name: 'SCORPIO', desc: 'Intense, mysterious, and passionate.', image: 'https://ik.imagekit.io/iufkpclvp/Hitam-astro/scorpio_2647417.png' },
  { name: 'SAGITTARIUS', desc: 'Adventurous, optimistic, and honest.', image: 'https://ik.imagekit.io/iufkpclvp/Hitam-astro/arrow_14888469.png' },
  { name: 'CAPRICORN', desc: 'Ambitious, disciplined, and wise.', image: 'https://ik.imagekit.io/iufkpclvp/Hitam-astro/aries_17925968.png' },
  { name: 'AQUARIUS', desc: 'Innovative, independent, and visionary.', image: 'https://ik.imagekit.io/iufkpclvp/Hitam-astro/aquarius_8606303.png' },
  { name: 'PISCES', desc: 'Dreamy, intuitive, and compassionate.', image: 'https://ik.imagekit.io/iufkpclvp/Hitam-astro/astrology_11882995.png' },
];
const ITEMS_VISIBLE = 4;
const INTERVAL_MS = 3000;

const Zodiac = () => {
  const [startIndex, setStartIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStartIndex((prev) => (prev + ITEMS_VISIBLE) % zodiacData.length);
    }, INTERVAL_MS);
    return () => clearInterval(interval);
  }, []);

  const getVisibleItems = () => {
    return zodiacData.slice(startIndex, startIndex + ITEMS_VISIBLE).length === ITEMS_VISIBLE
      ? zodiacData.slice(startIndex, startIndex + ITEMS_VISIBLE)
      : [
          ...zodiacData.slice(startIndex),
          ...zodiacData.slice(0, ITEMS_VISIBLE - (zodiacData.length - startIndex)),
        ];
  };

  const visibleItems = getVisibleItems();

  return (
    <div className="w-full py-10 bg-white overflow-hidden">
      {/* Desktop View */}
      <div className="hidden md:grid grid-cols-4 gap-20 px-6 transition-all duration-700 ease-in-out">
        {visibleItems.map((zodiac, index) => (
          <div key={index} className="flex items-center space-x-4">
            <img
              src={zodiac.image}
              alt={zodiac.name}
              className="w-16 h-16 object-contain"
            />
            <div className="text-left">
              <p className="text-lg font-semibold">{zodiac.name}</p>
              <p className="text-sm text-gray-600">{zodiac.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile View - Icons Only */}
      <div className="md:hidden grid grid-cols-4 gap-6 px-4 transition-all duration-700 ease-in-out">
        {visibleItems.map((zodiac, index) => (
          <div key={index} className="flex justify-center">
            <img
              src={zodiac.image}
              alt={zodiac.name}
              className="w-12 h-12 object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Zodiac;
