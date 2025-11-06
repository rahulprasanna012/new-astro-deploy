import React from "react";
import PanchangImage from "../../assets/learn/panchang.png";

export default function PanchangSection() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 text-gray-800">
      <div className="max-w-4xl mx-auto">
        {/* Top Info Box */}
        <div className="bg-amber-50 border border-amber-200 text-amber-800 p-3 rounded-md text-sm mb-6">
          Rahu, Gulika and Yamaghanda period should be avoided even during
          auspicious time as these timings are considered inauspicious. 🔆{" "}
          <span className="text-amber-700 font-medium">
            Rahu / Gulika / Yamaghanda
          </span>
        </div>

        {/* Choose Date Section */}
        <section className="bg-white rounded-2xl shadow p-6 mb-10">
          <h2 className="text-lg font-semibold mb-2">
            Choose a Date to Find Panchang
          </h2>
          <p className="text-sm text-gray-600 mb-6">
            Get <span className="font-medium text-gray-800">Hindu Panchang</span>{" "}
            for USA, UK, India, Canada or any country/city. Enter date and city
            name and click submit button.
          </p>

          {/* Date & Location */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 inline-block mb-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date
                </label>
                <div className="flex gap-2">
                  <select className="border border-gray-300 rounded-md p-2 text-sm">
                    <option>2025</option>
                    <option>2026</option>
                  </select>
                  <select className="border border-gray-300 rounded-md p-2 text-sm">
                    <option>Sep</option>
                    <option>Oct</option>
                  </select>
                  <select className="border border-gray-300 rounded-md p-2 text-sm">
                    <option>01</option>
                    <option>02</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Your Location
                </label>
                <input
                  type="text"
                  defaultValue="Ujjain, Madhya Pradesh, India"
                  className="border border-gray-300 rounded-md p-2 text-sm w-64"
                />
              </div>
            </div>

            <button className="mt-6 bg-green-600 text-white px-6 py-2 rounded-md text-sm font-medium hover:bg-green-700">
              GET PANCHANG
            </button>
          </div>

          {/* Upcoming Festivals */}
          <div className="mb-8">
            <h3 className="font-semibold mb-3">
              Upcoming Hindu Festivals & Vrat/Upvaas Days
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Hindu festivals and important vrats / upvaas coming up during the
              next 30 days is given below.
            </p>

            <div className="border border-gray-200 rounded-lg overflow-hidden">
              {[
                ["Randiv Jayanti", "September 02"],
                ["Parvva Ekadashi", "September 03"],
                ["Pradosh Vrat", "September 05"],
                ["Onam", "September 05"],
                ["Anant Chaturdashi", "September 06"],
                ["Ganesh Visarjan", "September 06"],
              ].map(([festival, date], i) => (
                <div
                  key={i}
                  className="flex justify-between items-center px-4 py-2 border-b last:border-0 text-sm"
                >
                  <span className="text-gray-700">{festival}</span>
                  <span className="text-gray-500">{date}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What is Panchang Section */}
        <section className="bg-white rounded-2xl shadow p-6 mb-8">
          <h2 className="text-lg font-semibold mb-4">
            What is Panchang? What is its importance?
          </h2>

          <img
            src={PanchangImage}
            alt="Panchang Calendar"
            className="w-full max-w-md mx-auto mb-6 rounded-lg"
          />

          <p className="text-sm text-gray-700 mb-3 leading-relaxed">
            Panchang or Panchangam is a daily Hindu calendar which is based on
            the position of celestial bodies. Panchang presents important
            astrological data in a tabulated form and provides valuable
            information to astrologers and common practicing astrology.
          </p>

          <p className="text-sm text-gray-700 mb-3 leading-relaxed">
            Panchang plays an important role in choosing the right day and time,
            i.e., shubh muhurat for performing rituals in traditional Hindu
            society.
          </p>

          <p className="text-sm text-gray-700 mb-3 leading-relaxed">
            Panchang is a Sanskrit word meaning Five Limbs. These five limbs
            represent five sources of energy: tithi, nakshatra, yoga, karana and
            vaar. Time and date are important in determining the accurate
            Panchang for a particular day.
          </p>

          <p className="text-sm text-gray-700 mb-3 leading-relaxed">
            Panchang may be different for two different places even for the same
            time. 2025 Panchang USA is different from Panchang UK even though
            the same time and date is selected. Even places within the US may
            have different Panchang for the same time.
          </p>

          {/* Tag Buttons */}
          <div className="flex flex-wrap gap-2 mt-6">
            {[
              "Auspicious Yoga",
              "Muhurta Timings",
              "Kundli Matching",
              "Free Kundli",
              "Mangal Dosh",
            ].map((item, i) => (
              <span
                key={i}
                className="bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm font-medium"
              >
                {item}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
