import React, { useState } from "react";
import serviceBg from "../../assets/product/Service-Bg.png";

export default function RelatedService() {
  const services = [
    {
      id: 1,
      title: "64 Yogini Bairava Homam",
      category: "Zodiac Insights",
      tag: "FREE",
      mrp: "₹ 9000.00",
      desc:
        "Explore the secrets of your star sign with this in-depth analysis of your astrological profile.",
      image: serviceBg,
    },
    {
      id: 2,
      title: "Ayush Homam",
      category: "Guidance Session",
      tag: "FREE",
      mrp: "₹ 250.00",
      desc:
        "Uncover the truth behind your questions with a personalized tarot card reading from our expert.",
      image: serviceBg,
    },
    {
      id: 3,
      title: "Ayush Homam - Advanced",
      category: "Energy Cleansing",
      tag: "FREE",
      mrp: "₹ 250.00",
      desc:
        "Experience the rejuvenating effects of crystal healing to align your energies and enhance well-being.",
      image: serviceBg,
    },
    {
      id: 4,
      title: "Bhagavathi Seva",
      category: "Transformational Call",
      tag: "FREE",
      mrp: "₹ 250.00",
      desc:
        "Work with a certified life coach to identify your goals and create actionable steps towards achieving them.",
      image: serviceBg,
    },
  ];

  const [cart, setCart] = useState([]);

  function isInCart(id) {
    return cart.some((c) => c.id === id);
  }

  function addToCart(item) {
    if (!isInCart(item.id)) setCart((s) => [...s, item]);
  }

  function onProductClick(item) {
    addToCart(item);
  }

  return (
    <div className="container mx-auto px-6 py-8">
      <h2 className="text-2xl md:text-3xl font-semibold text-green-700 mb-6">
        Related Services You May Like
      </h2>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {services.map((s) => (
          <article
            key={s.id}
            className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden flex flex-col"
          >
            <div className="h-44 sm:h-48 w-full overflow-hidden">
              <img
                src={s.image}
                alt={s.title}
                className="w-full h-full object-cover cursor-pointer transform transition-transform duration-300 hover:scale-105"
                onClick={() => onProductClick(s)}
              />
            </div>

            <div className="p-4 flex-1 flex flex-col">
              <h3
                className="text-lg font-bold leading-tight mb-1 cursor-pointer"
                onClick={() => onProductClick(s)}
              >
                {s.title}
              </h3>

              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-gray-500">{s.category}</p>
                <span className="text-xs font-semibold bg-green-50 text-green-700 px-2 py-1 rounded-full border border-green-100">
                  {s.tag}
                </span>
              </div>

              <p
                className="text-sm text-gray-600 mb-4 flex-1 overflow-hidden"
                style={{ minHeight: "3rem" }}
              >
                {s.desc}
              </p>

              <div className="flex items-center justify-between mt-auto pt-2">
                <span className="text-xs font-medium bg-green-50 text-green-700 px-2 py-1 rounded-md border border-green-100">
                  MRP: {s.mrp}
                </span>

                <button
                  onClick={() => addToCart(s)}
                  className={`px-3 py-2 text-sm font-medium rounded shadow focus:outline-none focus:ring-2 focus:ring-green-300 transition-colors disabled:opacity-60 ${
                    isInCart(s.id)
                      ? "bg-green-800 text-white"
                      : "bg-green-600 text-white"
                  }`}
                >
                  {isInCart(s.id) ? "Added" : "Add Cart"}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Simple floating cart indicator */}
      <div className="fixed right-6 bottom-6">
        <div className="bg-white border border-gray-200 rounded-lg shadow flex items-center gap-3 px-4 py-2">
          <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-green-700"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 21a1 1 0 100-2 1 1 0 000 2zm10 0a1 1 0 100-2 1 1 0 000 2z"
              />
            </svg>
          </div>

          <div>
            <p className="text-xs text-gray-500">Cart</p>
            <p className="text-sm font-semibold">
              {cart.length} item{cart.length !== 1 ? "s" : ""}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
