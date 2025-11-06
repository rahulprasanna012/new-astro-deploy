import React from "react";

// Import images (make sure these files exist under src/assets/learn/)
import Neuro1 from "../../assets/learn/Neuro-1.png";
import Neuro2 from "../../assets/learn/Neuro-2.png";
import Neuro3 from "../../assets/learn/Neuro-3.png";
import Neuro4 from "../../assets/learn/Neuro-4.png";
import Neuro5 from "../../assets/learn/Neuro-5.png";
import Neuro6 from "../../assets/learn/Neuro-6.png";

const thumbnails = [
  { src: Neuro1, alt: "Find Your Lucky Number", label: "Find Your Lucky Number" },
  { src: Neuro2, alt: "Life Path Number", label: "Life Path Number" },
  { src: Neuro3, alt: "Chinese Lucky Numbers", label: "Chinese Lucky Numbers" },
  { src: Neuro4, alt: "Are You Psychic?", label: "Are You Psychic?" },
  { src: Neuro5, alt: "Birth Stone Finder", label: "Birth Stone Finder" },
  { src: Neuro6, alt: "Love Calculator", label: "Love Calculator" },
];

export default function FreeNumerology() {
  return (
    <div className="min-h-screen bg-white py-16 px-6 md:px-12 lg:px-24">
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <header className="mb-8">
          <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 leading-tight">
            Free Numerology – Compatibility And Numerology Calculators
          </h1>
        </header>

        {/* Intro paragraph */}
        <section className="prose prose-lg max-w-none text-gray-700 mb-8">
          <p>
            Know more about numerology or the science of relating numbers and its effects on a personality and life of a person.
            The Numerology section on this website provides information on numerology, how numbers influence the life of a person,
            lucky numbers, unlucky numbers etc... There are also Numerology Calculators to calculate Life Path Number, Destiny Number etc...
          </p>
        </section>

        {/* Horizontal thumbnails */}
        <section className="mb-8">
          <div className="flex gap-4 overflow-x-auto py-2 hide-scrollbar">
            {thumbnails.map((t, idx) => (
              <div key={idx} className="flex-none w-24 text-center">
                <div className="w-24 h-16 bg-gray-100 rounded overflow-hidden shadow-sm">
                  <img
                    src={t.src}
                    alt={t.alt}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src =
                        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='120'%3E%3Crect width='100%25' height='100%25' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-size='12' fill='%23909090'%3Eno image%3C/text%3E%3C/svg%3E";
                    }}
                  />
                </div>
                <div className="mt-2 text-xs text-gray-600">{t.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Section: Chinese Lucky Numbers */}
        <section className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">
            Chinese Lucky Numbers & Chinese Unlucky Numbers
          </h2>
          <p className="text-gray-700 mb-2">
            Know about Chinese Lucky Numbers and Chinese Unlucky Numbers. Lucky Numbers as per Chinese numerology are the
            following: <strong>2, 3, 6, 8, 9 and 13</strong>.
          </p>
          <p className="text-gray-700">
            Unlucky numbers as per Chinese astrology are: <strong>1, 4, 5, 7, 13, 14</strong>.
          </p>
        </section>

        {/* Section: Numerology Lucky Number Calculator */}
        <section className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            Numerology Lucky Number Calculator
          </h3>
          <p className="text-gray-700 mb-3">
            Find out your lucky number based on your full name and date of birth. This calculator reveals your life path number,
            destiny number, soul number, inner dream number and personality number.
          </p>
          <a
            href="#"
            className="inline-block text-sm font-medium text-emerald-700 hover:underline"
          >
            Numerology Lucky Number Calculator »
          </a>
        </section>

        {/* Section: About Different Numbers */}
        <section className="mb-10">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            About Different Numbers and Their Effect on Personality
          </h3>
          <p className="text-gray-700 mb-4">
            Know about the different types of numbers according to numerology that affect the personality of an individual.
          </p>

          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="text-emerald-700 hover:underline">
                About Life Path Numbers »
              </a>
            </li>
            <li>
              <a href="#" className="text-emerald-700 hover:underline">
                Life Path Number Calculator »
              </a>
            </li>
            <li>
              <a href="#" className="text-emerald-700 hover:underline">
                About Destiny Numbers »
              </a>
            </li>
          </ul>
        </section>

        {/* Minimal footer note */}
        <footer className="text-xs text-gray-500">
          <p>
            Content provided for informational purposes. For an in-depth reading, use the calculators above or consult a qualified numerologist.
          </p>
        </footer>
      </div>

      {/* Hide scrollbar CSS */}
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
