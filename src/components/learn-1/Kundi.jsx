import React from "react";
import Learn1 from "../../assets/learn/Learn-1.png"; // ✅ Correct image import

export default function Kundli() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* -------------------- HEADER IMAGE -------------------- */}
        <div className="rounded-lg overflow-hidden shadow-md border border-gray-100">
          <img
            src={Learn1}
            alt="Kundli Matching"
            className="w-full h-64 object-cover"
          />
        </div>

        {/* -------------------- DESCRIPTION -------------------- */}
        <div className="mt-8 bg-white p-6 rounded-lg shadow text-gray-700 leading-relaxed text-[15px]">
          <p>
            <span className="font-semibold">Kundli matching</span> or{" "}
            <span className="font-semibold">Kundli milan</span> is the Vedic
            astrology equivalent of horoscope matching for marriage. In Indian
            societies, especially where arranged marriages are common, Kundli
            matching is the most important factor before proceeding with a
            marriage proposal. Matching kundlis of prospective bride and groom
            will let them know how stars influence their marriage and what
            remedial measures are needed to ensure eternal marital bliss.
          </p>
        </div>

        {/* -------------------- PREDICTION FORM -------------------- */}
        <div className="mt-6 border border-gray-200 rounded-lg overflow-hidden shadow">
          <div className="bg-green-600 text-white px-6 py-3 font-semibold text-center uppercase tracking-wide">
            Enter Details for Prediction
          </div>

          <div className="p-6">
            {/* System Selector */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">
                Choose System
              </label>
              <select className="mt-1 block w-full rounded border-gray-300 shadow-sm focus:ring-2 focus:ring-green-300 focus:border-green-500">
                <option>Guna Milan</option>
                <option>Ashta Kuta</option>
              </select>
            </div>

            {/* Input Grids */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Girl's details */}
              <div className="border rounded-lg p-4 bg-gray-50">
                <h3 className="text-gray-800 font-semibold">
                  Girl's Birth Details
                </h3>

                <div className="mt-3 space-y-3 text-sm">
                  <div>
                    <label className="block">Girl's Name</label>
                    <input
                      className="mt-1 block w-full rounded border-gray-300 p-2"
                      placeholder="Enter girl's name"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block">Location</label>
                      <input
                        className="mt-1 block w-full rounded border-gray-300 p-2"
                        placeholder="City"
                      />
                    </div>
                    <div>
                      <label className="block">Birth Date</label>
                      <input
                        type="date"
                        className="mt-1 block w-full rounded border-gray-300 p-2"
                      />
                    </div>
                    <div>
                      <label className="block">Birth Time</label>
                      <input
                        type="time"
                        className="mt-1 block w-full rounded border-gray-300 p-2"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Boy's details */}
              <div className="border rounded-lg p-4 bg-gray-50">
                <h3 className="text-gray-800 font-semibold">
                  Boy's Birth Details
                </h3>

                <div className="mt-3 space-y-3 text-sm">
                  <div>
                    <label className="block">Boy's Name</label>
                    <input
                      className="mt-1 block w-full rounded border-gray-300 p-2"
                      placeholder="Enter boy's name"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block">Location</label>
                      <input
                        className="mt-1 block w-full rounded border-gray-300 p-2"
                        placeholder="City"
                      />
                    </div>
                    <div>
                      <label className="block">Birth Date</label>
                      <input
                        type="date"
                        className="mt-1 block w-full rounded border-gray-300 p-2"
                      />
                    </div>
                    <div>
                      <label className="block">Birth Time</label>
                      <input
                        type="time"
                        className="mt-1 block w-full rounded border-gray-300 p-2"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="mt-6 text-center">
              <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-2.5 rounded-lg font-semibold shadow">
                Match Kundli
              </button>
            </div>
          </div>
        </div>

        {/* -------------------- INFORMATION LIST -------------------- */}
        <div className="mt-8 bg-white rounded-lg shadow p-6">
          <h4 className="font-semibold text-gray-800 text-lg">
            Kundli Milan or Gun Milan & its Importance
          </h4>

          <ul className="mt-4 divide-y divide-gray-100">
            {[
              "Check Pournatham using South Indian Method",
              "Are you Manglik? Check your Manglik Dosha or Kuja Dosha",
              "Matching stars make the heaven or do we have a choice?",
              "Know about your Shani Dosha or Sade-Sati Period",
              "Check Akshattra Porutham for Marriage",
              "Jathagam Porutham based on Tamil system",
              "Jathaka Porutham based on Kerala system",
            ].map((t, i) => (
              <li
                key={i}
                className="flex items-center justify-between py-3 cursor-pointer hover:bg-gray-50 transition"
              >
                <div className="flex items-center">
                  <span className="h-2.5 w-2.5 bg-green-500 rounded-full mr-3"></span>
                  <span className="text-gray-700 text-sm">{t}</span>
                </div>
                <span className="text-gray-400 text-lg">›</span>
              </li>
            ))}
          </ul>
        </div>

        {/* -------------------- FOOTER -------------------- */}
        <p className="mt-8 text-center text-xs text-gray-400">
          Designed with React + Tailwind CSS • Replace image path for your illustration
        </p>
      </div>
    </div>
  );
}
