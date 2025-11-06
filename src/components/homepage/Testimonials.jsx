import React from "react";

/* Inline SVGs (no deps) */
const QuoteIcon = () => (
  <svg viewBox="0 0 24 24" className="h-10 w-10 fill-green-700" aria-hidden>
    <path d="M9.2 7.5c0 2.4-1.4 4.2-3.7 4.9-.4.1-.5.5-.3.8.2.3.6.5 1 .5 1.7 0 3 1.4 3 3.1A3.1 3.1 0 0 1 6 20.9c-2.6 0-4.6-2.2-4.6-5.3 0-5 3.6-8.1 7.8-8.1.1 0 .2 0 .2.1v-.1c-.1 0-.1 0-.2 0zM22.3 7.5c0 2.4-1.4 4.2-3.7 4.9-.4.1-.5.5-.3.8.2.3.6.5 1 .5 1.7 0 3 1.4 3 3.1a3.1 3.1 0 0 1-3.2 3.1c-2.6 0-4.6-2.2-4.6-5.3 0-5 3.6-8.1 7.8-8.1h.2v-.1h-.2z" />
  </svg>
);

const Star = () => (
  <svg viewBox="0 0 20 20" className="h-4 w-4 fill-green-600" aria-hidden>
    <path d="M10 1.7 12.8 7l6 .5-4.5 3.8 1.4 5.6L10 14.9 4.3 17l1.4-5.6L1.2 7.5l6-.5L10 1.7z" />
  </svg>
);

const TESTIMONIALS = [
  {
    name: "Alex",
    text:
      "Hey there! Just wanted to say that life is all about enjoying the ride. It's all about finding joy in the little things, like hanging out with friends or exploring new places.",
  },
  {
    name: "Jamie",
    text:
      "Hey! Life’s a journey, and it’s all about having fun along the way. Whether it’s chilling with friends or discovering new spots, let’s soak up all the good times!",
  },
  {
    name: "Chris",
    text:
      "Hey! Life’s about enjoying every moment. From hanging out with friends to exploring new adventures, let’s make the most of it!",
  },
];

function RatingRow() {
  return (
    <div className="mt-2 flex items-center justify-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} />
      ))}
    </div>
  );
}

function Avatar({ name }) {
  const initial = name.charAt(0).toUpperCase();
  return (
    <div className="mx-auto mt-4 grid h-14 w-14 place-items-center rounded-full bg-gray-200 text-base font-semibold text-gray-700">
      {initial}
    </div>
  );
}

function TestimonialCard({ name, text }) {
  return (
    <div className="flex h-full flex-col items-center rounded-2xl border border-green-100 bg-green-50/30 p-8 text-center shadow-sm">
      <div className="mb-1">
        <QuoteIcon />
      </div>
      <p className="mx-auto max-w-sm text-[13px] leading-6 text-gray-700">{text}</p>
      <RatingRow />
      <Avatar name={name} />
      <div className="mt-2 text-[12px] font-semibold text-gray-800">{name}</div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="w-full bg-white py-14">
      <div className="mx-auto max-w-7xl px-4">
        {/* Heading */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Check <span className="text-green-600">out</span> what people are saying!
          </h2>
          <p className="mx-auto mt-2 max-w-3xl text-xs leading-6 text-gray-600 sm:text-[13px]">
            At the Academy of Hitam Astro, we dive into the awesome wisdom of Vedic sciences,
            helping people connect with ancient teachings. Our online courses include Astrology,
            Numerology, Vastu, Palmistry, Tarot Reading, and more, all led by experienced pros.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <TestimonialCard key={t.name} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
}
