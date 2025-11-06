import React from "react";
import KundaliChart from "../../assets/learn/Kundali-2.png";

const houses = [
  { title: "First House (Tanu Bhava)", desc: "Represents self, physical appearance, and personality." },
  { title: "Second House (Dhana Bhava)", desc: "Governs wealth, family, speech, and resources." },
  { title: "Third House (Sahaj Bhava)", desc: "Indicates courage, siblings, communication, and initiative." },
  { title: "Fourth House (Sukha Bhava)", desc: "Relates to home, mother, comforts, and property." },
  { title: "Fifth House (Putra Bhava)", desc: "Symbolises creativity, children, education, and romance." },
  { title: "Sixth House (Shatru Bhava)", desc: "Represents health, service, obstacles, and enemies." },
  { title: "Seventh House (Kalatra Bhava)", desc: "Governs marriage, partnerships, and relationships." },
  { title: "Eighth House (Mrityu Bhava)", desc: "Relates to transformations, longevity, and mysteries." },
  { title: "Ninth House (Dharma Bhava)", desc: "Signifies luck, religion, spirituality, and higher learning." },
  { title: "Tenth House (Karma Bhava)", desc: "Represents career, status, and social standing." },
  { title: "Eleventh House (Labha Bhava)", desc: "Focuses on gains, aspirations, and friendships." },
  { title: "Twelfth House (Vyaya Bhava)", desc: "Concerns losses, expenses, spirituality, and isolation." },
];

export default function KundaliDetails() {
  return (
    <div className="min-h-screen bg-white py-12 px-6 md:px-12 lg:px-24">
      <div className="max-w-3xl mx-auto">
        {/* Intro section */}
        <section className="text-gray-700 mb-8 leading-relaxed">
          <h1 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">Details in Kundli</h1>
          <p className="mb-4">
            The Janma Kundali is divided into 12 houses, with each house representing a unique aspect of an individual’s life.
            Each house is assigned a specific zodiac sign, based on the sign rising at the moment of birth. The position of planets
            within these houses, along with their aspects, helps astrologers understand the core personality, behaviour, and life
            journey of the individual.
          </p>
          <p>
            Unlike the <span className="text-emerald-700 font-medium">Western Birth chart</span>, this system follows the Earth’s seasonal
            cycles, creating a fundamental distinction between Western (Tropical) and Vedic (Sidereal) astrology systems.
          </p>
        </section>

        {/* Houses list */}
        <section className="mb-8">
          <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-4">
            The 12 Houses and Their Meanings
          </h2>
          <ul className="space-y-3 text-sm md:text-base text-gray-700">
            {houses.map((h, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="w-2 h-2 bg-emerald-600 rounded-full mt-2"></span>
                <p>
                  <span className="font-semibold text-gray-800">{h.title}:</span> {h.desc}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* Kundali chart image */}
        <section className="mb-10">
          <div className="flex justify-center">
            <img
              src={KundaliChart}
              alt="Kundali Chart"
              className="w-full max-w-xl rounded-md shadow-md border mr-44"
            />
          </div>
          <p className="text-xs text-gray-500 text-center mt-2">
            Representation of Vedic Janma Kundali (Birth Chart)
          </p>
        </section>

        {/* Q&A Section */}
        <section className="text-gray-700 leading-relaxed space-y-6 text-sm md:text-base">
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">
              Can a birth chart predict marriage?
            </h3>
            <p>
              Yes, in Vedic astrology, the seventh house represents the spouse, and Venus is the primary significator of marriage.
              To understand marriage-related details, astrologers examine the position of the seventh lord, aspects on both the
              seventh house and its lord, and the placement of Venus.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-2">
              How do I see if I have Mangal Dosh?
            </h3>
            <p>
              Mangal Dosh arises when Mars is positioned in certain houses that are deemed malefic. Since Mars signifies conflict and
              strong desires, its placement in specific houses can affect family life. Remedies may help reduce its negative effects.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-2">
              How do you see marriage matching?
            </h3>
            <p>
              Marriage compatibility is assessed using Nakshatras and Rashis through methods such as Dashakoota and Ashtakoota.
              Dashakoota (Porutham) is common in South India, while Ashtakoota (Gun Milan) is used in North India.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-2">
              How do I see my wealth in the birth chart?
            </h3>
            <p>
              Wealth in a Janma Kundali is analyzed through the 2nd and 11th houses, along with Jupiter’s placement. The second house
              represents assets, while the eleventh governs income and gains. Favorable planetary alignments here signify prosperity.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-2">
              Is the Western Natal Chart different from my Vedic Janam Kundali chart?
            </h3>
            <p>
              Yes, they differ. Western (Tropical) astrology uses the Sayan system, while Vedic (Sidereal) astrology follows the
              Nirayana system. This leads to differences in planetary positions for the same person in both systems.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
