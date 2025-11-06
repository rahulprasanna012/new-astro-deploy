import React from "react";

function ArrowRight() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M5 12h14" />
      <path d="M13 5l7 7-7 7" />
    </svg>
  );
}

export default function ExpertCTA() {
  return (
    <section className="w-full px-4 py-3">
      <div
        className="
          mx-auto max-w-6xl
          rounded-3xl bg-[#EAF6E9]
          shadow-[0_6px_24px_rgba(16,185,129,0.15)]
          ring-1 ring-green-200/50
        "
      >
        <div
          className="
            flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between
            md:p-8
          "
        >
          {/* Text */}
          <div>
            <h2 className="text-2xl font-extrabold leading-tight text-gray-900 md:text-3xl">
              Here to answer your astrology questions!
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-700">
              Looking for more insights? Our knowledgeable astrology advisors are
              ready to provide detailed explanations on any topic you wish to explore.
            </p>
          </div>

          {/* Button */}
          <div className="sm:self-end">
            <button
              type="button"
              className="
                inline-flex items-center gap-2
                rounded-full bg-white px-5 py-3
                text-sm font-semibold text-gray-900
                shadow-[0_4px_14px_rgba(16,185,129,0.25)]
                ring-1 ring-green-200 transition
                hover:bg-green-50 active:translate-y-[1px]
              "
            >
              Talk to an Expert
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
