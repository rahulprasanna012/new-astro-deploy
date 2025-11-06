import React from "react";

/* Inline SVG icons (lightweight, no extra deps) */
const icons = {
  globe: (
    <svg viewBox="0 0 24 24" className="h-8 w-8 stroke-green-700" fill="none" strokeWidth="1.6">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3.5 3.8 3.5 13.2 0 18M12 3c-3.5 3.8-3.5 13.2 0 18" />
    </svg>
  ),
  support: (
    <svg viewBox="0 0 24 24" className="h-8 w-8 stroke-green-700" fill="none" strokeWidth="1.6">
      <path d="M6 9a6 6 0 0 1 12 0v6a3 3 0 0 1-3 3h-1" />
      <path d="M6 12v3a3 3 0 0 0 3 3h1" />
      <circle cx="5" cy="12" r="2" />
      <circle cx="19" cy="12" r="2" />
    </svg>
  ),
  moderator: (
    <svg viewBox="0 0 24 24" className="h-8 w-8 stroke-green-700" fill="none" strokeWidth="1.6">
      <path d="M12 3l8 4v5c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V7l8-4z" />
      <path d="M9.5 12l1.8 1.8L15 10" />
    </svg>
  ),
  workshop: (
    <svg viewBox="0 0 24 24" className="h-8 w-8 stroke-green-700" fill="none" strokeWidth="1.6">
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <path d="M7 10h10M7 14h5" />
      <path d="M9 6V4h6v2" />
    </svg>
  ),
  pathway: (
    <svg viewBox="0 0 24 24" className="h-8 w-8 stroke-green-700" fill="none" strokeWidth="1.6">
      <path d="M5 20c0-3 3-4 7-4s7-1 7-4-3-4-7-4-7-1-7-4" />
      <circle cx="6" cy="4" r="2" />
      <circle cx="18" cy="12" r="2" />
      <circle cx="6" cy="20" r="2" />
    </svg>
  ),
  resources: (
    <svg viewBox="0 0 24 24" className="h-8 w-8 stroke-green-700" fill="none" strokeWidth="1.6">
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M8 4v16M4 8h16" />
    </svg>
  ),
  lectures: (
    <svg viewBox="0 0 24 24" className="h-8 w-8 stroke-green-700" fill="none" strokeWidth="1.6">
      <path d="M3 7l9-4 9 4-9 4-9-4z" />
      <path d="M21 10l-9 4-9-4M21 14l-9 4-9-4" />
    </svg>
  ),
  community: (
    <svg viewBox="0 0 24 24" className="h-8 w-8 stroke-green-700" fill="none" strokeWidth="1.6">
      <circle cx="12" cy="7" r="3" />
      <path d="M5 21a7 7 0 0 1 14 0" />
      <circle cx="4" cy="10" r="2" />
      <circle cx="20" cy="10" r="2" />
    </svg>
  ),
  certificate: (
    <svg viewBox="0 0 24 24" className="h-8 w-8 stroke-green-700" fill="none" strokeWidth="1.6">
      <rect x="4" y="5" width="16" height="14" rx="2" />
      <path d="M8 9h8M8 12h6" />
      <path d="M18 20l-2-2-2 2v-4h4v4z" />
    </svg>
  ),
};

const FEATURES = [
  {
    icon: icons.globe,
    title: "COMPREHENSIVE LEARNING",
    text:
      "Experience the depth of ancient wisdom with our excellence courses at the Academy of Vedic Vidya. Unlock the secrets of Vedic knowledge.",
  },
  {
    icon: icons.support,
    title: "FLEXIBLE LEARNING SUPPORT",
    text:
      "Study on your schedule with live and recorded sessions, resources, and Q&A to support your progress.",
  },
  {
    icon: icons.moderator,
    title: "DEDICATED CLASS MODERATORS",
    text:
      "Every cohort is guided by expert moderators to keep sessions engaging, interactive, and on track.",
  },
  {
    icon: icons.workshop,
    title: "INTERACTIVE WORKSHOPS",
    text:
      "Join hands-on workshops designed to immerse you in Vedic practices and rituals for deeper learning.",
  },
  {
    icon: icons.pathway,
    title: "PERSONALIZED LEARNING PATHWAYS",
    text:
      "Tailor your educational journey with curated pathways that align to your individual interests and goals.",
  },
  {
    icon: icons.resources,
    title: "ACCESS TO EXCLUSIVE RESOURCES",
    text:
      "Gain insights from rare manuscripts and course documents available through our academy.",
  },
  {
    icon: icons.lectures,
    title: "EXPERT-LED LECTURES",
    text:
      "Learn from seasoned scholars and practitioners bringing real-world wisdom into the classroom.",
  },
  {
    icon: icons.community,
    title: "COMMUNITY ENGAGEMENT",
    text:
      "Be part of a vibrant community sharing insights and practices that strengthen your connection to Vedic culture.",
  },
  {
    icon: icons.certificate,
    title: "CERTIFICATION UPON COMPLETION",
    text:
      "Receive recognized certification that validates your knowledge and skills in Vedic studies.",
  },
];

function FeatureCard({ icon, title, text }) {
  return (
    <div className="rounded-2xl border border-green-100 bg-green-50/25 p-6 text-center shadow-sm transition hover:shadow-md">
      <div className=" mb-4 mx-auto grid h-14 w-14 place-items-center rounded-full bg-green-100">
        {icon}
      </div>
      <h3 className="mb-2 text-sm font-extrabold tracking-tight text-gray-900">
        {title}
      </h3>
      <p className="mx-auto max-w-xs text-xs leading-5 text-gray-600">{text}</p>
    </div>
  );
}

export default function WhyChoose() {
  return (
    <section className="w-full bg-white py-16">
      <div className="mx-auto max-w-6xl px-4">
        {/* Headline */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Why Choose <span className="text-green-600">Hitam Astro</span>
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-[11px] leading-5 text-gray-500 sm:text-xs">
            At the Academy of Vedic Vidya, we share the timeless wisdom of Vedic sciences, empowering
            individuals through ancient teachings. Our online courses cover Astrology, Numerology,
            Vastu, Palmistry, Tarot Reading, and more, all taught by seasoned experts.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>

      </div>
    </section>
  );
}
