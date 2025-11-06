import React from "react";
import KundaliChart from "../../assets/learn/Kundali-3.png";

export default function KundaliDesc() {
  return (
    <div className="min-h-screen bg-white py-1 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
      <div className="max-w-3xl w-full text-center">
        {/* Kundali Image */}
        <img
          src={KundaliChart}
          alt="Vedic Astrology North Indian Birth Chart"
          className="w-80 sm:w-96  rounded-sm border border-red-300 shadow-md  mr-40"
        />

        {/* Caption */}
        <p className="text-xs italic text-gray-500 mb-8 mr-96">
          Vedic Astrology North Indian Birth Chart
        </p>

        {/* Heading */}
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4 mr-[65vh]">
          Can a birth chart predict children?
        </h2>

        {/* Paragraph */}
        <p className="text-gray-700 text-justify leading-relaxed text-base sm:text-lg">
          Yes. The significator for children in a birth chart is the fifth house,
          known as Putra Bhava. Jupiter is also associated with children, as they
          are considered a blessing for a couple, and Jupiter signifies all
          things auspicious. To assess the presence and influence of children in
          an individual's life, astrologers analyse the Lord of the fifth house,
          its placement, and any aspects it receives.
        </p>
      </div>
    </div>
  );
}
