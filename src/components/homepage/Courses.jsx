import React from "react";

// ✅ Import all images from your local assets folder
import advancedAstrology from "../../assets/home/Frame1.png";
import basicAstrology from "../../assets/home/Frame2.png";
import intermediateAstrology from "../../assets/home/Frame3.png";
import numerology from "../../assets/home/Frame4.png";
import yantraRemedies from "../../assets/home/Frame5.png";
import mantraRemedies from "../../assets/home/Frame6.png";

const COURSES = [
  {
    title: "ADVANCED ASTROLOGY",
    img: advancedAstrology,
    desc: "Lorem ipsum dolor sit amet consec Pellentesque nascetur sed tellus ut vehicula eu consectetur elit at.",
  },
  {
    title: "BASIC ASTROLOGY",
    img: basicAstrology,
    desc: "Lorem ipsum dolor sit amet consec Pellentesque nascetur sed tellus ut vehicula eu consectetur elit at.",
  },
  {
    title: "INTERMEDIATE ASTROLOGY",
    img: intermediateAstrology,
    desc: "Lorem ipsum dolor sit amet consec Pellentesque nascetur sed tellus ut vehicula eu consectetur elit at.",
  },
  {
    title: "NUMEROLOGY",
    img: numerology,
    desc: "Lorem ipsum dolor sit amet consec Pellentesque nascetur sed tellus ut vehicula eu consectetur elit at.",
  },
  {
    title: "YANTRA/REMEDIES",
    img: yantraRemedies,
    desc: "Lorem ipsum dolor sit amet consec Pellentesque nascetur sed tellus ut vehicula eu consectetur elit at.",
  },
  {
    title: "MANTRA/REMEDIES",
    img: mantraRemedies,
    desc: "Lorem ipsum dolor sit amet consec Pellentesque nascetur sed tellus ut vehicula eu consectetur elit at.",
  },
];

function CourseCard({ title, img, desc }) {
  return (
    <div className="group flex flex-col rounded-2xl border border-green-100 bg-green-50/20 p-4 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
      <div className="overflow-hidden rounded-xl">
        <img
          src={img}
          alt={title}
          className="h-48 w-full rounded-xl object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="mt-4 flex flex-col">
        <h3 className="text-lg font-extrabold text-gray-900 text-left ">{title}</h3>
        <p className="mt-2 text-sm text-gray-600 flex-1">{desc}</p>
        <button className="mt-4 self-center rounded-md border border-green-500 px-4 py-2 text-sm font-medium text-green-700 transition hover:bg-green-500 hover:text-white">
          Learn More
        </button>
      </div>
    </div>
  );
}

export default function Courses() {
  return (
    <section className="w-full bg-white py-16">
      <div className="mx-auto max-w-6xl px-4 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
          Course <span className="text-green-600">Offered</span>
        </h2>
        <p className="mt-3 max-w-3xl mx-auto text-sm sm:text-base text-gray-600">
          Check out our awesome selection of occult science courses! They're all about helping you dive
          into the fascinating world of ancient Vedic wisdom. Here's what we've got for you:
        </p>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          {COURSES.map((course) => (
            <CourseCard key={course.title} {...course} />
          ))}
        </div>

        <div className="mt-10">
          <button className="rounded-md bg-green-700 px-6 py-2 text-sm font-semibold text-white transition hover:bg-green-800">
            View all Courses
          </button>
        </div>
      </div>
    </section>
  );
}
