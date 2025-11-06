// src/components/Kundali.jsx
import React, { useState } from "react";
import KundaliBanner from "../../assets/learn/Kundali-1.png"; // <-- update path if needed

const years = Array.from({ length: 120 }, (_, i) => new Date().getFullYear() - i); // last 120 years
const months = [
  { val: "01", label: "Jan" },
  { val: "02", label: "Feb" },
  { val: "03", label: "Mar" },
  { val: "04", label: "Apr" },
  { val: "05", label: "May" },
  { val: "06", label: "Jun" },
  { val: "07", label: "Jul" },
  { val: "08", label: "Aug" },
  { val: "09", label: "Sep" },
  { val: "10", label: "Oct" },
  { val: "11", label: "Nov" },
  { val: "12", label: "Dec" },
];
const days = Array.from({ length: 31 }, (_, i) => String(i + 1).padStart(2, "0"));
const hours = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, "0")); // 01..12
const minutes = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, "0"));
const ampm = ["AM", "PM"];
const languages = ["English", "Hindi", "Tamil", "Telugu", "Kannada", "Malayalam"];

export default function HeroKundali() {
  const [form, setForm] = useState({
    name: "",
    gender: "male",
    year: String(new Date().getFullYear()),
    month: "01",
    day: "01",
    hour: "12",
    minute: "00",
    ampm: "AM",
    place: "",
    language: "English",
  });

  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value, type } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }));
  }

  function validate() {
    const err = {};
    if (!form.name.trim()) err.name = "Please enter your name";
    if (!form.place.trim()) err.place = "Please enter place of birth";
    // simple date check: not needed heavy, but ensure year is present
    if (!form.year) err.year = "Select birth year";
    return err;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const err = validate();
    if (Object.keys(err).length) {
      setErrors(err);
      return;
    }
    // prepare ISO-like values if needed
    const birthDate = `${form.year}-${form.month}-${form.day}`;
    const birthTime = `${form.hour}:${form.minute} ${form.ampm}`;
    const payload = { ...form, birthDate, birthTime };
    // Replace with your API call. For now we log it.
    console.log("Kundali form submitted:", payload);
    alert("Kundali request submitted (check console).");
  }

  return (
    <div className="min-h-screen bg-white py-12 px-6 md:px-12 lg:px-24">
      <div className="max-w-3xl mx-auto">
        {/* Banner */}
        <div className="mb-8">
          <div className="w-full rounded overflow-hidden shadow-sm">
            <img
              src={KundaliBanner}
              alt="Kundali banner"
              className="w-full object-cover h-40 md:h-52"
              onError={(e) => {
                e.currentTarget.src =
                  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='900' height='220'%3E%3Crect width='100%25' height='100%25' fill='%23fbe9c4'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-size='28' fill='%23b45309'%3EKundali Banner%3C/text%3E%3C/svg%3E";
              }}
            />
          </div>
        </div>

        {/* Intro text */}
        <div className="prose max-w-none text-gray-700 mb-8">
          <p>
            A Janma Kundali, or Vedic birth chart, is an astrological chart mapping the positions of planets
            within zodiac signs and houses at the precise time and location of an individual's birth. Also
            referred to simply as a Kundali, it serves as a guide to understanding a person's qualities, mindset,
            life path, strengths, weaknesses, and more.
          </p>
          <p>
            Unlike the <a className="text-emerald-700 hover:underline" href="#">Western Birth chart</a>, system follows
            the Earth’s seasonal cycles, creating a fundamental distinction between Western (Tropical) and Vedic (Sidereal)
            astrology systems.
          </p>
        </div>

        <h3 className="text-lg font-semibold text-gray-900 mb-4">Get Your Janam Kundali</h3>
        <p className="text-gray-600 mb-6">
          To generate your free Janma Kundali, please enter your birth details — such as date, month, year, time, and birthplace —
          into the form below.
        </p>

        {/* Form card */}
        <form onSubmit={handleSubmit} className="bg-white border rounded shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M3 7h18M5 7v10a2 2 0 002 2h10a2 2 0 002-2V7" />
              </svg>
              <h4 className="text-sm font-medium text-gray-800">Enter Birth Details</h4>
            </div>
            <div className="text-xs text-gray-400">All fields are required</div>
          </div>

          {/* Name */}
          <div className="mb-4">
            <label className="block text-xs font-medium text-gray-700 mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter Your Name"
              className={`w-full rounded border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-200 ${
                errors.name ? "border-red-400" : "border-gray-200"
              }`}
            />
            {errors.name && <div className="text-xs mt-1 text-red-600">{errors.name}</div>}
          </div>

          {/* Gender */}
          <div className="mb-4">
            <label className="block text-xs font-medium text-gray-700 mb-2">Gender</label>
            <div className="flex items-center gap-6">
              <label className="inline-flex items-center text-sm">
                <input
                  type="radio"
                  name="gender"
                  value="male"
                  checked={form.gender === "male"}
                  onChange={handleChange}
                  className="form-radio h-4 w-4 text-emerald-600"
                />
                <span className="ml-2 text-gray-700">Male</span>
              </label>
              <label className="inline-flex items-center text-sm">
                <input
                  type="radio"
                  name="gender"
                  value="female"
                  checked={form.gender === "female"}
                  onChange={handleChange}
                  className="form-radio h-4 w-4 text-emerald-600"
                />
                <span className="ml-2 text-gray-700">Female</span>
              </label>
            </div>
          </div>

          {/* Birth Date */}
          <div className="mb-4">
            <label className="block text-xs font-medium text-gray-700 mb-2">Birth Date</label>
            <div className="flex gap-3">
              <select
                name="year"
                value={form.year}
                onChange={handleChange}
                className="flex-1 rounded border px-3 py-2 text-sm border-gray-200 focus:outline-none"
                aria-label="Birth year"
              >
                {years.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>

              <select
                name="month"
                value={form.month}
                onChange={handleChange}
                className="w-28 rounded border px-3 py-2 text-sm border-gray-200 focus:outline-none"
                aria-label="Birth month"
              >
                {months.map((m) => (
                  <option key={m.val} value={m.val}>
                    {m.label}
                  </option>
                ))}
              </select>

              <select
                name="day"
                value={form.day}
                onChange={handleChange}
                className="w-20 rounded border px-3 py-2 text-sm border-gray-200 focus:outline-none"
                aria-label="Birth day"
              >
                {days.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
            {errors.year && <div className="text-xs mt-1 text-red-600">{errors.year}</div>}
          </div>

          {/* Birth Time */}
          <div className="mb-4">
            <label className="block text-xs font-medium text-gray-700 mb-2">Birth Time</label>
            <div className="flex gap-3 items-center">
              <select
                name="hour"
                value={form.hour}
                onChange={handleChange}
                className="w-22 rounded border px-3 py-2 text-sm border-gray-200 focus:outline-none"
                aria-label="Birth hour"
              >
                {hours.map((h) => (
                  <option key={h} value={h}>
                    {h}
                  </option>
                ))}
              </select>

              <select
                name="minute"
                value={form.minute}
                onChange={handleChange}
                className="w-22 rounded border px-3 py-2 text-sm border-gray-200 focus:outline-none"
                aria-label="Birth minute"
              >
                {minutes.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>

              <select
                name="ampm"
                value={form.ampm}
                onChange={handleChange}
                className="w-20 rounded border px-3 py-2 text-sm border-gray-200 focus:outline-none"
                aria-label="AM or PM"
              >
                {ampm.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Place of Birth */}
          <div className="mb-4">
            <label className="block text-xs font-medium text-gray-700 mb-1">Place of Birth</label>
            <input
              type="text"
              name="place"
              value={form.place}
              onChange={handleChange}
              placeholder="Enter Place Name..."
              className={`w-full rounded border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-200 ${
                errors.place ? "border-red-400" : "border-gray-200"
              }`}
            />
            {errors.place && <div className="text-xs mt-1 text-red-600">{errors.place}</div>}
          </div>

          {/* Language */}
          <div className="mb-6">
            <label className="block text-xs font-medium text-gray-700 mb-1">Language</label>
            <select
              name="language"
              value={form.language}
              onChange={handleChange}
              className="w-48 rounded border px-3 py-2 text-sm border-gray-200 focus:outline-none"
            >
              {languages.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </div>

          {/* Submit */}
          <div className="flex justify-center">
            <button
              type="submit"
              className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-6 py-2 rounded shadow"
            >
              GET KUNDLI
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
