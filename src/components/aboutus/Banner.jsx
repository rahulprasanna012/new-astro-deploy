import React from "react";
import { Link } from "react-router-dom";

export default function Banner({
  title = "Happy to help you!",
  description = "Need more details? Our expert academic counsellors will be happy to patiently explain everything that you want to know.",
  buttonText = "Talk to an Expert",
}) {
  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="relative rounded-2xl bg-gradient-to-b from-emerald-50 to-emerald-100 border border-emerald-200 shadow-lg p-6 sm:p-8">
        <div className="absolute inset-0 rounded-2xl pointer-events-none" aria-hidden>
          <div className="w-full h-full rounded-2xl shadow-inner" />
        </div>

        <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex-1">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold leading-tight text-emerald-900">
              {title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-emerald-800 max-w-2xl">
              {description}
            </p>
          </div>

          <div className="flex-shrink-0 flex items-center">
            <Link
              to="/contactusform"
              className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/60 backdrop-blur-sm ring-1 ring-emerald-200 shadow-sm hover:shadow transition text-emerald-900"
              aria-label={buttonText}
            >
              <span className="font-medium text-sm">{buttonText}</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="w-4 h-4"
                aria-hidden
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 12h14M12 5l7 7-7 7"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
