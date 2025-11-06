import React, { useMemo, useState } from "react";
import {
  FaRegCalendar as Calendar,
  FaMapMarkerAlt as MapPin,
  FaSun as Sun,
  FaMoon as Moon,
  FaUser as User,
  FaUsers as Users,
  FaClock as Clock,
} from "react-icons/fa";

const fieldBase =
  "w-full rounded-md border border-gray-300 bg-white/90 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-green-600";

const SectionLabel = ({ children }) => (
  <p className="text-[13px] font-medium text-gray-700 mb-1">{children}</p>
);

export default function PredictionForm() {
  const [form, setForm] = useState({
    name: "",
    gender: "male",
    date: { dd: "", mm: "", yyyy: "" },
    time: { hh: "", mm: "", meridiem: "AM" },
    place: "",
    marital: "Unmarried",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const setField = (path, value) => {
    setForm((prev) => {
      const next = { ...prev };
      const keys = Array.isArray(path) ? path : [path];
      let ref = next;
      for (let i = 0; i < keys.length - 1; i++) ref = ref[keys[i]];
      ref[keys[keys.length - 1]] = value;
      return next;
    });
  };

  const birthDateISO = useMemo(() => {
    const { dd, mm, yyyy } = form.date;
    if (dd && mm && yyyy && yyyy.length === 4) {
      const d = Number(dd),
        m = Number(mm),
        y = Number(yyyy);
      if (d >= 1 && d <= 31 && m >= 1 && m <= 12) {
        return `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      }
    }
    return null;
  }, [form.date]);

  const birthTime24h = useMemo(() => {
    const { hh, mm, meridiem } = form.time;
    if (hh !== "" && mm !== "") {
      let H = Number(hh);
      const M = String(mm).padStart(2, "0");
      if (meridiem === "PM" && H < 12) H += 12;
      if (meridiem === "AM" && H === 12) H = 0;
      if (H >= 0 && H <= 23) return `${String(H).padStart(2, "0")}:${M}`;
    }
    return null;
  }, [form.time]);

  const statusOptions = ["Unmarried", "Married", "Divorced", "Widowed"];
  const digitsOnly = (v) => v.replace(/\D/g, "");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!form.name.trim() || !birthDateISO || !birthTime24h || !form.place.trim()) {
      setError("Please fill in all required fields with valid values.");
      return;
    }

    const payload = {
      name: form.name.trim(),
      gender: form.gender,
      birthDate: birthDateISO,
      birthTime: birthTime24h,
      birthPlace: form.place.trim(),
      maritalStatus: form.marital,
    };

    setLoading(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/predictions/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        let msg = "Failed to submit form";
        try {
          const errorData = await response.json();
          if (errorData?.message) msg = errorData.message;
        } catch (_) {}
        throw new Error(msg);
      }

      setSuccess("Prediction request submitted successfully!");
      setForm({
        name: "",
        gender: "male",
        date: { dd: "", mm: "", yyyy: "" },
        time: { hh: "", mm: "", meridiem: "AM" },
        place: "",
        marital: "Unmarried",
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md rounded-xl bg-white/95 shadow-2xl backdrop-blur">
      <div className="rounded-t-xl bg-green-700 px-5 py-3 text-center text-[13px] font-semibold text-white">
        Enter Details for FREE PREDICTION
      </div>

      <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4">
        {error && <p className="text-sm text-red-600">{error}</p>}
        {success && <p className="text-sm text-green-600">{success}</p>}

        {/* Name */}
        <div>
          <SectionLabel>Name</SectionLabel>
          <div className="relative">
            <input
              type="text"
              aria-label="Name"
              placeholder="Enter Your Name"
              className={`${fieldBase} pr-9`}
              value={form.name}
              onChange={(e) => setField("name", e.target.value)}
            />
            <User className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
        </div>

        {/* Gender */}
        <div>
          <SectionLabel>Gender</SectionLabel>
          <div className="grid grid-cols-2 gap-3">
            {[
              { key: "male", label: "Male", icon: <Users className="inline-block mr-2" /> },
              { key: "female", label: "Female", icon: <Users className="inline-block mr-2" /> },
            ].map((g) => (
              <button
                type="button"
                key={g.key}
                onClick={() => setField("gender", g.key)}
                className={`rounded-md border px-4 py-2 text-sm font-medium transition ${
                  form.gender === g.key
                    ? "border-green-600 bg-green-50 text-green-700"
                    : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                }`}
              >
                {g.icon}
                {g.label}
              </button>
            ))}
          </div>
        </div>

        {/* Birth Date */}
        <div>
          <SectionLabel>Birth Date</SectionLabel>
          <div className="relative grid grid-cols-12 gap-2">
            <input
              inputMode="numeric"
              maxLength={2}
              className={`col-span-4 ${fieldBase}`}
              placeholder="DD"
              value={form.date.dd}
              onChange={(e) => setField(["date", "dd"], digitsOnly(e.target.value).slice(0, 2))}
            />
            <input
              inputMode="numeric"
              maxLength={2}
              className={`col-span-4 ${fieldBase}`}
              placeholder="MM"
              value={form.date.mm}
              onChange={(e) => setField(["date", "mm"], digitsOnly(e.target.value).slice(0, 2))}
            />
            <input
              inputMode="numeric"
              maxLength={4}
              className={`col-span-4 ${fieldBase} pr-9`}
              placeholder="YYYY"
              value={form.date.yyyy}
              onChange={(e) => setField(["date", "yyyy"], digitsOnly(e.target.value).slice(0, 4))}
            />
            <Calendar className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
        </div>

        {/* Birth Time */}
        <div>
          <SectionLabel>Birth Time</SectionLabel>
          <div className="grid grid-cols-12 gap-2 items-center">
            <div className="col-span-5 relative">
              <input
                inputMode="numeric"
                maxLength={2}
                className={fieldBase}
                placeholder="HH"
                value={form.time.hh}
                onChange={(e) => setField(["time", "hh"], digitsOnly(e.target.value).slice(0, 2))}
              />
            </div>
            <div className="col-span-1 text-center text-gray-500">:</div>
            <div className="col-span-6 relative">
              <input
                inputMode="numeric"
                maxLength={2}
                className={`${fieldBase} pr-9`}
                placeholder="MM"
                value={form.time.mm}
                onChange={(e) => setField(["time", "mm"], digitsOnly(e.target.value).slice(0, 2))}
              />
              <Clock className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {[
              { key: "AM", icon: <Sun className="inline-block mr-2" /> },
              { key: "PM", icon: <Moon className="inline-block mr-2" /> },
            ].map((m) => (
              <button
                type="button"
                key={m.key}
                onClick={() => setField(["time", "meridiem"], m.key)}
                className={`rounded-md border px-4 py-2 text-sm font-medium transition ${
                  form.time.meridiem === m.key
                    ? "border-green-600 bg-green-50 text-green-700"
                    : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                }`}
              >
                {m.icon}
                {m.key}
              </button>
            ))}
          </div>
        </div>

        {/* Birth Place */}
        <div>
          <SectionLabel>Birth Place</SectionLabel>
          <div className="relative">
            <input
              type="text"
              placeholder="Start Typing, then choose nearest place from list"
              className={`${fieldBase} pr-9`}
              value={form.place}
              onChange={(e) => setField("place", e.target.value)}
              list="places"
            />
            <MapPin className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <datalist id="places">
              <option value="New Delhi" />
              <option value="Mumbai" />
              <option value="Bengaluru" />
              <option value="Kolkata" />
              <option value="Chennai" />
            </datalist>
          </div>
        </div>

        {/* Marital Status */}
        <div>
          <SectionLabel>Marital Status</SectionLabel>
          <div className="grid grid-cols-2 gap-3">
            {statusOptions.map((opt) => (
              <button
                type="button"
                key={opt}
                onClick={() => setField("marital", opt)}
                className={`rounded-md border px-3 py-2 text-sm font-medium transition ${
                  form.marital === opt
                    ? "border-green-600 bg-green-50 text-green-700"
                    : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Submit */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-green-600 px-4 py-2.5 text-sm font-semibold text-white shadow hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-600 disabled:opacity-50"
          >
            {loading ? "Submitting..." : "Continue"}
          </button>
        </div>
      </form>
    </div>
  );
}
