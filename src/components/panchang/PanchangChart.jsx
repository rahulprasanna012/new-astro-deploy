import React from "react";

const quickPills = [
  "Panchang 2025",
  "Today's Horoscope",
  "Panchang 2026",
  "Choghadiya Timings",
  "Tithi Calendar",
];

const panchangQuick = {
  location: "Ujjain, Madhya Pradesh, India",
  dateLine: "Hindu panchang September 01, 2025, Monday – Bhadrapada Sukla Paksha",
  summary:
    "Panchang today at a glance - Tithi Navami upto 02:43 AM then Dashami. Nakshatra Jyeshtha upto 07:55 PM then Moola. Yoga Vishkambha upto 04:31 PM followed by Prithi. Karana Balava upto 01:54 PM, then Kaulava upto 02:43 AM, then Taitila.",
  rahukaal: "Today rahukaal is from 07:46 AM to 09:19 AM. Moon is in Vrischika before entering Dhanu rashi at 07:55 PM.",
  sunrise: "6:13 AM",
  sunset: "6:40 PM",
  moonrise: "1:57 PM",
  moonset: "12:32 AM",
};

const detailRows = [
  { label: "Tithi", value: "Sukla Paksha Navami", time: "Sep 01 02:43 AM — Sep 02 02:43 AM" },
  { label: "Nakshatra", value: "Jyeshtha", time: "Aug 31 05:27 PM — Sep 01 07:55 PM" },
  { label: "Karana", value: "Balava", time: "Sep 01 01:54 AM — Sep 01 02:43 AM" },
  { label: "Yoga", value: "Vishkambha", time: "Aug 31 03:58 PM — Sep 01 04:31 PM" },
  { label: "Vara", value: "Somwar (Monday)", time: "" },
];

export default function PanchangChart() {
  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-8 lg:px-16">
      <div className="max-w-4xl mx-auto">
        {/* intro paragraph */}
        <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-6">
          Panchang is the astrological daily calendar based on the Indian calendar. Daily panchang is one of
          the most popular reference manual for astrologers and people of the Hindu community who rely on a day's
          planetary position to determine auspicious timing, festivals, vrats etc...
        </p>

        {/* pills row */}
        <div className="flex gap-3 overflow-x-auto py-2 pb-6 hide-scrollbar">
          {quickPills.map((p, i) => (
            <button
              key={i}
              className="flex-shrink-0 text-sm px-3 py-2 rounded-full bg-white border border-gray-200 shadow-sm text-gray-700 hover:bg-emerald-50"
            >
              {p}
            </button>
          ))}
        </div>

        {/* Today's Panchang header */}
        <h2 className="text-xl font-semibold text-gray-900 mb-2">Today's Panchang • आज का पंचांग</h2>
        <p className="text-sm text-gray-600 mb-6">
          {panchangQuick.dateLine}
          <br />
          <span className="text-gray-700">{panchangQuick.location}</span>
        </p>

        {/* summary block */}
        <div className="mb-6 text-gray-700">
          <p className="leading-relaxed">{panchangQuick.summary}</p>
          <p className="mt-2 text-sm text-gray-600">{panchangQuick.rahukaal}</p>
        </div>

        {/* yellow summary card */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden border">
          <div className="bg-yellow-300 px-4 py-3 flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-gray-800">Panchang September 1, 2025</div>
              <div className="text-xs text-gray-600 mt-1">{panchangQuick.location}</div>
            </div>
            <div className="text-xs text-gray-500">Quick view</div>
          </div>

          {/* top green strip with quick times */}
          <div className="bg-emerald-800 text-white px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div className="flex items-center gap-6 text-sm">
              <div className="text-xs text-emerald-100">
                <div className="font-semibold">Sunrise</div>
                <div className="mt-1">{panchangQuick.sunrise}</div>
              </div>
              <div className="text-xs text-emerald-100">
                <div className="font-semibold">Sunset</div>
                <div className="mt-1">{panchangQuick.sunset}</div>
              </div>
              <div className="text-xs text-emerald-100">
                <div className="font-semibold">Moonrise</div>
                <div className="mt-1">{panchangQuick.moonrise}</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button className="bg-white text-emerald-700 text-xs px-3 py-1 rounded-full shadow">Get Your Free Horoscope</button>
            </div>
          </div>

          {/* detail list */}
          <div className="p-4 bg-white">
            <div className="space-y-3">
              {detailRows.map((r, idx) => (
                <div key={idx} className="flex items-start justify-between gap-4">
                  <div className="w-36 text-sm text-gray-600">{r.label}</div>
                  <div className="flex-1 text-sm text-gray-800">{r.value}</div>
                  <div className="w-40 text-right text-xs text-gray-500">{r.time}</div>
                </div>
              ))}
            </div>

            {/* small CTA strip */}
            <div className="mt-6 flex items-center justify-between">
              <div className="text-xs text-gray-500">Panchang data source • Ujjain, Madhya Pradesh</div>
              <div className="flex gap-3">
                <button className="text-emerald-700 bg-emerald-50 px-3 py-1 text-sm rounded-md border border-emerald-100">Rahu, Shubh Muhurat..</button>
                <button className="bg-emerald-700 text-white px-3 py-1 text-sm rounded-md">Share</button>
              </div>
            </div>
          </div>
        </div>

        {/* additional explanatory section */}
        <div className="mt-6 text-gray-700 space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">About Panchang</h3>
          <p className="leading-relaxed text-sm">
            Panchang provides tithi, nakshatra, yoga and karana details for each day along with sunrise, sunset,
            muhurat and planetary timings. These are used to pick auspicious dates and plan religious activities.
          </p>
        </div>

        <div className="mt-8 text-sm text-gray-500 text-center">
          <small>Last updated: Sep 1, 2025 • Ujjain, Madhya Pradesh, India</small>
        </div>
      </div>

      {/* little helper CSS for hiding scrollbars */}
      <style jsx>{`
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
