import React from "react";

// ✅ Import all images from your assets folder
import analysis1 from "../../assets/home/Analysis.png";
import analysis2 from "../../assets/home/Analysis.png";
import analysis3 from "../../assets/home/Analysis.png";
import analysis4 from "../../assets/home/Analysis.png";
import analysis5 from "../../assets/home/Analysis.png";
import analysis6 from "../../assets/home/Analysis.png";
import { Link } from "react-router-dom";

const IMAGES = [analysis1, analysis2, analysis3, analysis4, analysis5, analysis6];

const CARDS = [
  {
    title: "Horoscope",
    subtitle: "Zodiac Insights",
    location:"horoscope",
    desc: "Explore the secrets of your star sign with this in-depth analysis of your astrological profile.",
    img: IMAGES[0],
  },
  {
    title: "Daily Panchang",
    subtitle: "Guidance Session",
    location:"panchang",
    desc: "Uncover the truth behind your questions with a personalized tarot card reading from our expert.",
    img: IMAGES[1],
  },
  {
    title: "Kundli",
    subtitle: "Energy Cleansing",
    location:"kundli",
    desc: "Experience the rejuvenating effects of crystal healing to align your energies.",
    img: IMAGES[2],
  },
  {
    title: "Match Manking",
    subtitle: "Stress Relief",
    location:"matchmaking",
    desc: "Join our guided meditation sessions to reduce stress and cultivate mindfulness in your daily life.",
    img: IMAGES[3],
  },
  {
    title: "Monthly Panchang",
    subtitle: "Unlocking Symbols",

    desc: "Decode the meanings behind your dreams and uncover insights about your subconscious mind.",
    img: IMAGES[4],
  },
  {
    title: "Numerology Prediction",
    subtitle: "Holistic Experience",
    location:"numerology",
    desc: "Discover a holistic approach to wellness at our upcoming retreat with renowned facilitators.",
    img: IMAGES[5],
  },
];

function PricePill() {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3 py-1 text-[11px] font-medium text-gray-600">
      <span className="line-through opacity-70">MRP: ₹2000.00</span>
      <span className="rounded-sm bg-white px-1.5 py-0.5 text-[10px] font-semibold text-green-600 ring-1 ring-green-200">
        FREE
      </span>
    </div>
  );
}

function FreeBadge() {
  return (
    <span className="ml-2 rounded-sm border border-green-200 bg-green-50 px-2 py-0.5 text-[10px] font-semibold text-green-600">
      FREE
    </span>
  );
}

function AnalysisCard({ title, subtitle, desc, img,location }) {
  return (
    <Link to={location} className="group overflow-hidden rounded-2xl border border-green-100 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
      <div className="relative">
        <img
          src={img}
          alt={title}
          className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
        <div className="pointer-events-none absolute inset-0 rounded-t-2xl ring-1 ring-black/5" />
      </div>

      <div className="grid gap-3 p-5">
        <h3 className="text-lg font-extrabold tracking-tight text-gray-900">{title}</h3>
        <p className="-mt-1 text-[13px] font-medium text-gray-600">
          {subtitle}
          <FreeBadge />
        </p>
        <p className="text-sm leading-relaxed text-gray-600">{desc}</p>
        <div className="mt-1 flex items-center justify-between">
          <PricePill />
          <button className="rounded-md bg-green-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-green-700">
            Get Now
          </button>
        </div>
      </div>
    </Link>
  );
}

export default function AnalysisSection() {
  return (
    <section className="w-full bg-white py-16">
      <div className="mx-auto max-w-6xl px-4 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
          Free <span className="text-green-600">Prediction</span>
        </h2>
        <p className="mt-2 text-xs text-gray-500 sm:text-sm">
          Our Vedic Astrological Reports provide you with the most relevant predictions for your future.
        </p>


        {/* Grid */}
        <div className="mt-10 grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          {CARDS.map((c) => (
            <AnalysisCard key={c.title} {...c} />
          ))}
        </div>
      </div>
    </section>
  );
}
