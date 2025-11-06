import React from "react";
import DailyHoro from "../../assets/learn/DailyHoro.png"; // ✅ correct import path

const signs = [
  { name: "Aries", short: "Today you're filled with energy and prepared to handle tough tasks with ease.", color: "bg-pink-50" },
  { name: "Taurus", short: "Today is going to be a refreshing mix of social joy and relief.", color: "bg-green-50" },
  { name: "Gemini", short: "You’ve been pushing too hard — today is perfect for slowing things down.", color: "bg-yellow-50" },
  { name: "Cancer", short: "Opportunities will come easily your way, but don’t hurry to take them all.", color: "bg-blue-50" },
  { name: "Leo", short: "Now is the perfect time to step back and breathe calmly today.", color: "bg-orange-50" },
  { name: "Virgo", short: "You may face moments that provoke sudden, unplanned reactions or impulsive behavior.", color: "bg-emerald-50" },
  { name: "Libra", short: "New paths are opening before you and offering fresh chances to grow.", color: "bg-purple-50" },
  { name: "Scorpio", short: "Think carefully and stay steadfast before fully committing yourself to anything.", color: "bg-red-50" },
  { name: "Sagittarius", short: "You are glowing with confidence today as it brings great results your way.", color: "bg-amber-50" },
  { name: "Capricorn", short: "Your thoughts are all over the place and hard to control today.", color: "bg-stone-50" },
  { name: "Aquarius", short: "Confusion might arise for you today because of changing circumstances around you.", color: "bg-cyan-50" },
  { name: "Pisces", short: "You’ll finally complete that long-deferred task today through hard work and luck.", color: "bg-sky-50" },
];

export default function AllHoroscope() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Intro Section */}
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900">
            Are you deeply concerned about today? Want to know what the future holds?
          </h2>
          <p className="mt-3 text-gray-600">
            Let the daily horoscope prediction guide you.
          </p>
        </div>

        {/* Title Section */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-800 mb-2">
            Choose your zodiac sign for today's horoscope
          </h3>
          <p className="text-sm text-gray-500">
            Given below is today's horoscope. Choose your zodiac sign from the list given below and get your horoscope for today.
          </p>
        </div>

        {/* Zodiac Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {signs.map((s) => (
            <div
              key={s.name}
              className="relative border rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0">
                  <div className="w-9 h-9 rounded-md flex items-center justify-center bg-indigo-100 text-indigo-700 font-medium">
                    {s.name.charAt(0)}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-semibold text-gray-800">{s.name}</h4>
                    <span className="text-xs text-green-600 font-medium">Today</span>
                  </div>
                  <p className="mt-2 text-xs text-gray-500">{s.short}</p>

                  <div className="mt-4 flex items-center justify-between">
                    <a href="#" className="text-xs text-green-600 font-medium hover:underline">
                      read more →
                    </a>
                    <div className="text-xs text-gray-400">&nbsp;</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Info Section */}
        <div className="mt-10 space-y-6 text-gray-700">
          <p>
            Know what astrology has to offer you today. Horoscope is the best way to know what your stars foretells.
            Get daily horoscope readings based on your <strong>zodiac sign</strong>.
            Daily horoscope and astrology readings forecasts how the stars are going to impact your life.
          </p>

          <p>
            Horoscope is the best way to know what the stars foretell. Astrology precisely predicts future and tells how
            the stars favor your endeavors and impact your life. Empower yourself using astrological knowledge and
            understand the universal forces working on you.
          </p>
        </div>

        {/* Banner Section */}
        <div className="mt-8 bg-white rounded-lg overflow-hidden shadow-md">
          <img
            src={DailyHoro}
            alt="Horoscope banner"
            className="w-full  h-44 md:h-64"
          />
          <div className="p-6">
            <h3 className="text-xl font-semibold text-gray-900">Daily Horoscope</h3>
            <p className="mt-2 text-gray-600 text-sm">
              Free horoscope 2025 with day to day predictions covering health, love, career and finance. If you have
              faith in astrology and believe there is a mysterious connection between celestial bodies and human life,
              the content of these pages will guide you in the right direction.
            </p>
          </div>
        </div>

        {/* Footer Text */}
        <div className="mt-6 mb-20 text-sm text-gray-600">
          <p>
            Today's horoscope will guide you through the day however, to ascertain future for extended period, read our
            weekly horoscope and monthly horoscope.
          </p>
        </div>
      </div>
    </div>
  );
}
