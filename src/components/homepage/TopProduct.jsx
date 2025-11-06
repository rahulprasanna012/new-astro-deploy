import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

// ✅ Reuse Heart Icon
function HeartIcon({ filled = false }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-5 w-5 ${
        filled ? "fill-green-600 stroke-green-600" : "fill-white stroke-green-600"
      }`}
      strokeWidth="1.8"
    >
      <path d="M12 21s-6.716-4.35-9.077-7.247C1.018 11.5 1.3 8.4 3.47 6.6a5 5 0 0 1 6.75.47L12 8.02l1.78-1.95a5 5 0 0 1 6.75-.47c2.17 1.8 2.45 4.9.55 7.153C18.716 16.65 12 21 12 21z" />
    </svg>
  );
}

function StarPill({ rating = 0 }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-md bg-green-600 px-2 py-0.5 text-xs font-semibold text-white">
      ⭐ {rating.toFixed(1)}
    </span>
  );
}

function ProductCard({ p }) {
  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-green-100 bg-white p-4 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
      {/* wishlist btn */}
      <button className="absolute right-3 top-3 rounded-full bg-white/90 p-1.5 shadow ring-1 ring-green-200 hover:bg-green-50">
        <HeartIcon />
      </button>

      {/* image */}
      <div className="mb-4 grid place-items-center">
        <img src={p?.images?.[0]?.url || p?.image} alt={p.name} className="h-44 w-44 object-contain" />
      </div>

      {/* title */}
      <h3 className="mb-2 line-clamp-2 text-[15px] font-semibold text-gray-900">{p.name}</h3>

      {/* price */}
      <div className="mt-auto flex items-center gap-2 text-sm">
        <span className="font-semibold text-gray-900">₹{p.price}</span>
      </div>
    </div>
  );
}

export default function TopProduct() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTopProducts = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/product/top-selling?limit=4`);
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error("Error fetching top products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTopProducts();
  }, []);

  return (
    <section className="w-full bg-white py-16">
      <div className="mx-auto max-w-7xl px-4">
        {/* Heading */}
        <div className="mb-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Top <span className="text-green-600">Selling Products</span>
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-gray-500">
            Best-selling and trusted by thousands of customers.
          </p>
        </div>

        {/* Loading */}
        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p, index) => (
              <ProductCard key={index} p={p} />
            ))}
          </div>
        )}

        {/* Button */}
        <Link to="/products" className="w-44 mx-auto text-center block mt-10">
          <button className="bg-green-700 hover:bg-green-800 px-4 py-2 text-xs font-semibold text-white rounded-md">
            View All Products
          </button>
        </Link>
      </div>
    </section>
  );
}
