import React from "react";

import aries from "../../assets/sign/sign1.png";
import taurus from "../../assets/sign/sign2.png";
import gemini from "../../assets/sign/sign3.png";
import cancer from "../../assets/sign/sign4.png";
import leo from "../../assets/sign/sign5.png";
import virgo from "../../assets/sign/sign6.png";
import libra from "../../assets/sign/sign7.png";
import scorpio from "../../assets/sign/sign8.png";
import sagittarius from "../../assets/sign/sign9.png";
import capricorn from "../../assets/sign/sign10.png";
import aquarius from "../../assets/sign/sign11.png";
import pisces from "../../assets/sign/sign12.png";


const SIGNS = [
  { name: "Aries", icon: aries },
  { name: "Taurus", icon: taurus },
  { name: "Gemini", icon: gemini },
  { name: "Cancer", icon: cancer },
  { name: "Leo", icon:  leo },
  { name: "Virgo", icon:  virgo },
  { name: "Libra", icon:  libra },
  { name: "Scorpio", icon:  scorpio },
  { name: "Sagittarius", icon:  sagittarius },
  { name: "Capricorn", icon: capricorn },
  { name: "Aquarius", icon:   aquarius },
  { name: "Pisces", icon:  pisces },
];

function Card({ name, icon }) {
  return (
    <button
      className="group relative w-full rounded-2xl border border-green-100 bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-green-400/50"
      aria-label={name}
      type="button"
    >
      <div className="mx-auto -mt-10 mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 text-3xl text-green-700 shadow-sm ring-1 ring-green-200">
        <img src={icon}/>
      </div>
      <div className="text-center text-sm font-medium text-green-800">{name}</div>
    </button>
  );
}

export default function MoonSign() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-white to-green-50/40">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <h1 className="mx-auto max-w-4xl text-center text-2xl font-bold leading-snug text-gray-900 sm:text-3xl md:text-4xl">
          Check Your Free <span className="text-green-600">Daily Moon Sign Report.</span>
        </h1>
        <p className="mx-auto mt-3 max-w-3xl text-center text-sm leading-relaxed text-gray-600 sm:text-base">
          Get your Free Daily Moon Sign Report and uncover the cosmic insights tailored just for you!
        </p>
        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-2 gap-x-5 gap-y-12 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {SIGNS.map((s) => (
            <div key={s.name} className="relative pt-10">
              <Card name={s.name} icon={s.icon} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
