import React from "react";
import Horo from "../../assets/learn/Horoscope-1.png";

export default function Horoscope() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        {/* Top small description */}
        <p className="text-sm text-gray-500 mb-6 text-center">
          Know what astrology and the planets have in store for people born under Scorpio sign. 
          Astrology reveals the effect of planets on Scorpio today.
        </p>

        {/* Hero image */}
        <div className="flex justify-center mb-6">
          <img
            src={Horo}
            alt="Scorpio Horoscope"
            className="w-full max-w-xl object-contain rounded-lg border border-gray-100 shadow-sm"
          />
        </div>

        {/* Navigation tabs */}
        <nav className="mb-8">
          <ul className="flex justify-center items-center gap-2 bg-gray-100 rounded-lg p-1">
            {[
              { key: "yesterday", label: "Yesterday" },
              { key: "today", label: "Today" },
              { key: "tomorrow", label: "Tomorrow" },
              { key: "weekly", label: "Weekly" },
              { key: "monthly", label: "Monthly" },
              { key: "yearly", label: "Yearly" },
            ].map((item) => (
              <li key={item.key} className="flex-1">
                <button
                  type="button"
                  className={`w-full text-xs md:text-sm py-2 rounded-md transition-all duration-150 focus:outline-none ${
                    item.key === "today"
                      ? "bg-amber-300 font-semibold"
                      : "hover:bg-white"
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Content sections */}
        <section className="space-y-6 text-gray-700 leading-relaxed">
          <div>
            <h3 className="text-base font-semibold text-gray-900 mb-1">
              Scorpio Daily Horoscope
            </h3>
            <p>
              Think carefully and stay balanced before fully committing yourself
              to anything. This is a time of fantasy for you. So, turn your mind
              towards romance and enjoying yourself. Applying a fantasy to
              romance will work to your advantage, but results may be very
              different if you try to be fanciful at your workplace.
            </p>
          </div>

          <div>
            <h3 className="text-base font-semibold text-gray-900 mb-1">
              Scorpio Health & Wellness Horoscope
            </h3>
            <p>
              You are full of energy and life today! You will also receive the
              required information which you needed about getting yourself
              treated the best way! It will be easy to diagnose and to cure your
              ailment which was quite an unattainable goal since long. Try to get
              a full body massage or spend time at a spa to stimulate your body
              and soul.
            </p>
          </div>

          <div>
            <h3 className="text-base font-semibold text-gray-900 mb-1">
              Scorpio Daily Love & Relationship Horoscope
            </h3>
            <p>
              You may feel a strong pull toward emotional security, seeking
              meaningful moments with your partner. A relaxed energy supports
              open communication, helping you express your needs more clearly.
              However, heightened emotions can lead to misunderstandings if left
              unchecked. Keep expectations realistic and manage impulsive
              reactions for a smoother, more loving connection.
            </p>
          </div>

          <div>
            <h3 className="text-base font-semibold text-gray-900 mb-1">
              Scorpio Career & Money Horoscope
            </h3>
            <p>
              You may find emotional depth influencing your career. Your
              analytical skills will be enhanced, so focus on your goals with
              precision. Expect fortunate decisions to come your way. However,
              be cautious, as unexpected accidents or intolerance might arise.
              Prioritize concentration to navigate these potential challenges in
              your professional life.
            </p>
          </div>
        </section>

        {/* Bottom navigation section */}
        <div className="mt-8">
          <ul className="flex justify-center gap-3 text-xs text-gray-500">
            {["Weekly", "Monthly", "Yearly", "Love"].map((label) => (
              <li
                key={label}
                className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-md shadow-sm hover:bg-amber-50 transition"
              >
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
