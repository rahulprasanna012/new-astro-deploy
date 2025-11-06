import React, { useEffect, useState } from "react";

export default function ComingSoon() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    mins: 0,
    secs: 0,
  });

  // Countdown to a launch date (set yours here)
  useEffect(() => {
    const launchDate = new Date("2025-12-01T00:00:00");
    const timer = setInterval(() => {
      const now = new Date();
      const diff = launchDate - now;
      if (diff <= 0) {
        clearInterval(timer);
        setTimeLeft({ days: 0, hours: 0, mins: 0, secs: 0 });
      } else {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const mins = Math.floor((diff / (1000 * 60)) % 60);
        const secs = Math.floor((diff / 1000) % 60);
        setTimeLeft({ days, hours, mins, secs });
      }
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className="min-h-screen flex flex-col justify-center items-center text-center text-white px-6 relative overflow-hidden"
      style={{
        backgroundImage:
          "url('https://ik.imagekit.io/iufkpclvp/Hitam-astro/Background.png?updatedAt=1758531537122')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 max-w-xl animate-fadeIn">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">
          🌙 Our Cosmic Shop is Coming Soon
        </h1>
        <p className="text-gray-200 mb-6 text-sm md:text-base">
          The stars are aligning! We’re preparing something special — an
          astrology e-commerce experience to elevate your spiritual journey.
        </p>

        {/* Countdown */}
        <div className="flex justify-center gap-6 mb-6 text-center">
          {["Days", "Hours", "Minutes", "Seconds"].map((label, idx) => {
            const value = [timeLeft.days, timeLeft.hours, timeLeft.mins, timeLeft.secs][idx];
            return (
              <div key={label}>
                <div className="text-3xl md:text-4xl font-bold">{String(value).padStart(2, "0")}</div>
                <div className="text-xs uppercase text-gray-300">{label}</div>
              </div>
            );
          })}
        </div>

        {/* Notify form (mock) */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("We'll notify you when we launch!");
          }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <input
            type="email"
            required
            placeholder="Enter your email"
            className="px-4 py-2 rounded-md text-black w-full sm:w-auto sm:min-w-[250px]"
          />
          <button
            type="submit"
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2 rounded-md transition"
          >
            Notify Me
          </button>
        </form>

        <p className="mt-6 text-sm text-gray-300">
          Follow us for updates and offers from <span className="text-emerald-400 font-medium">Hitam Astro</span>.
        </p>
      </div>
    </div>
  );
}
