// src/components/product/ProductDetail.jsx
import React, { useState, useEffect, useMemo } from "react";
import { useParams, Link, useNavigate, useLocation } from "react-router-dom";
import Banner from "../product/Banner";
import { useShop } from "../../context/ShopContext";
import { isLoggedIn } from "../../utils/auth";
import ReviewSection from "./ReviewSection.jsx";

/* ---------- Icons & Stars ---------- */
function IconStar({ className = "w-4 h-4 inline-block", filled }) {
  return (
    <svg className={`${className} ${filled ? "text-amber-400" : "text-gray-300"}`} viewBox="0 0 20 20" fill="currentColor" aria-hidden>
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.975a1 1 0 00.95.69h4.18c.969 0 1.371 1.24.588 1.81l-3.383 2.46a1 1 0 00-.364 1.118l1.287 3.976c.3.921-.755 1.688-1.54 1.118l-3.384-2.46a1 1 0 00-1.176 0l-3.384 2.46c-.784.57-1.838-.197-1.54-1.118l1.286-3.976a1 1 0 00-.364-1.118L2.044 9.402c-.783-.57-.38-1.81.588-1.81h4.18a1 1 0 00.95-.69L9.05 2.927z" />
    </svg>
  );
}
function Stars({ value = 0 }) {
  const rounded = Math.round(value);
  return (
    <span className="inline-flex text-amber-400 align-middle">
      {[1, 2, 3, 4, 5].map((i) => <IconStar key={i} filled={i <= rounded} />)}
    </span>
  );
}

// NEW: utility to make a summary from description
function getSummary(text, maxLength = 150) {
  if (!text) return "";
  const firstSentence = text.split('. ')[0];
  return firstSentence.length < maxLength
    ? firstSentence + (firstSentence.endsWith('.') ? "" : "...")
    : text.slice(0, maxLength) + "...";
}

export default function ProductDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { addToCart, toggleWishlist, inWishlist } = useShop();

  const [product, setProduct] = useState(null);
  const [selected, setSelected] = useState("");
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState("details");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // NEW: rating state
  const [avgRating, setAvgRating] = useState(0);
  const [reviewCount, setReviewCount] = useState(0);

  // load product
  useEffect(() => {
    setLoading(true);
    setError("");
    fetch(`${import.meta.env.VITE_API_URL}/product/${slug}`)
      .then((res) => {
        if (!res.ok) throw new Error("Product not found");
        return res.json();
      })
      .then((data) => {
        const normalized = {
          ...data,
          id: data.id || data._id || data.productId,
          title: data.title || data.name,
          price: Number(data.price) || 0,
          image:
            data.image ||
            data.img ||
            data.images?.main ||
            data.images?.[0]?.url ||
            "",
          images: data.images || {},
          category: data.category || "",
          original: data.original || data.regularPrice || 0,
          featured: Boolean(data.featured),
        };
        setProduct(normalized);
        setSelected(normalized.images?.main || normalized.image || "");
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [slug]);

  // NEW: fetch rating for this product (like on the grid)
  useEffect(() => {
    if (!product?.id) return;
    let cancelled = false;
    (async () => {
      try {
        const r = await fetch(`${import.meta.env.VITE_API_URL}/reviews/${product.id}`, {
          headers: { Accept: "application/json" },
          credentials: "include",
        });
        if (!r.ok) {
          if (!cancelled) { setAvgRating(0); setReviewCount(0); }
          return;
        }
        const { reviews = [] } = await r.json();
        const count = reviews.length;
        const avg = count
          ? Math.round(
              (reviews.reduce((s, rv) => s + (Number(rv.rating) || 0), 0) / count) * 10
            ) / 10
          : 0;
        if (!cancelled) { setAvgRating(avg); setReviewCount(count); }
      } catch {
        if (!cancelled) { setAvgRating(0); setReviewCount(0); }
      }
    })();

    return () => { cancelled = true; };
  }, [product?.id]);

  useEffect(() => { window.scrollTo(0, 0); }, [slug]);

  if (loading) return <div className="max-w-4xl mx-auto p-8">Loading...</div>;

  if (error || !product) {
    return (
      <div className="max-w-4xl mx-auto p-8">
        <h1 className="text-2xl font-semibold mb-2">Product not found</h1>
        <p className="text-gray-600 mb-4">
          The product you’re looking for doesn’t exist or has been removed.
        </p>
        <Link to="/product" className="text-emerald-700 underline">
          ← Back to Products
        </Link>
      </div>
    );
  }

  const thumbs = product.images?.thumbs || [product.image || product.images?.main].filter(Boolean);
  const wished = inWishlist(product.id);
  const changeQty = (delta) => setQty((q) => Math.max(1, q + delta));

  return (
    <div className="bg-gray-50 min-h-screen py-6 sm:py-10">
      <div className="max-w-6xl mx-auto bg-white rounded-lg shadow-sm overflow-hidden">
        {/* Breadcrumb */}
        <div className="px-4 sm:px-6 pt-6">
          <Link to="/product" className="text-sm text-emerald-700 underline">
            ← Back to Products
          </Link>
        </div>

        {/* Main Section */}
        <div className="flex flex-col md:flex-row items-start gap-6 p-4 sm:p-6 md:p-8">
          {/* Left - Gallery */}
          <div className="w-full md:w-1/3">
            <div className="relative bg-gray-50 rounded-lg p-4 flex flex-col items-center">
              {product.featured && (
                <div className="absolute left-0 top-0 bg-emerald-600 text-white text-xs font-semibold px-3 py-1 rounded-br-lg">
                  Best Seller
                </div>
              )}
              <img src={selected} alt={product.title} className="w-full h-64 object-contain rounded-md drop-shadow-md bg-white p-3" />
              <div className="mt-4 w-full overflow-x-auto">
                <div className="flex gap-2">
                  {thumbs.map((src, i) => (
                    <button
                      key={i}
                      onClick={() => setSelected(src)}
                      className={`flex-none border rounded-md p-1 ${selected === src ? "ring-2 ring-emerald-300" : "border-gray-200"}`}
                      aria-label={`thumbnail-${i}`}
                    >
                      <img src={src} alt={`thumb-${i}`} className="w-20 h-14 object-cover rounded-sm" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right - Product Info */}
          <div className="w-full md:w-2/3">
            <div className="flex flex-col sm:flex-row sm:justify-between">
              <div>
                <h1 className="text-2xl md:text-3xl font-semibold text-gray-800">{product.title}</h1>

                {/* ★ Rating fetched from DB */}
                <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <Stars value={avgRating || 0} />
                    <span>{avgRating || 0} ★ ({reviewCount} {reviewCount === 1 ? "review" : "reviews"})</span>
                  </div>
                  <span className="text-sm">
                    Category:
                    <strong className="text-gray-700 ml-1">{product.category}</strong>
                  </span>
                </div>

                {/* Price */}
                <div className="mt-4 flex items-center gap-4 flex-wrap">
                  <div>
                    <div className="text-sm text-gray-500 font-medium">Price:</div>
                    <div className="flex items-baseline gap-3">
                      {product.original ? (
                        <span className="line-through text-gray-400">₹{Number(product.original).toFixed(2)}</span>
                      ) : null}
                      <span className="text-2xl font-bold text-emerald-700">₹{Number(product.price).toFixed(2)}</span>
                    </div>
                  </div>
                  <div className="hidden md:block ml-auto">
                    <span className="text-xs bg-emerald-600 text-white px-3 py-1 rounded-md font-medium">
                      {product.currency || "INR"}
                    </span>
                  </div>
                </div>

                {/* Description - summarized only at top */}
                {product.description && (
                  <p className="mt-4 text-gray-600 text-sm sm:text-base">
                    {getSummary(product.description, 150)}
                  </p>
                )}

                {/* Buttons */}
                <div className="mt-6 flex flex-wrap gap-3">
                  <div className="flex items-center border rounded-md">
                    <button onClick={() => changeQty(-1)} className="px-3 py-2 text-lg bg-white hover:bg-gray-50">−</button>
                    <input
                      value={qty}
                      onChange={(e) => setQty(Math.max(1, parseInt(e.target.value || "1", 10)))}
                      className="w-14 text-center py-2 outline-none"
                    />
                    <button onClick={() => changeQty(1)} className="px-3 py-2 text-lg bg-white hover:bg-gray-50">+</button>
                  </div>

                  <button
                    className="flex-1 sm:flex-none px-5 py-2 rounded-md bg-emerald-600 text-white font-medium hover:bg-emerald-700 flex items-center justify-center gap-2"
                    onClick={() => {
                      if (!isLoggedIn()) return navigate("/login", { state: { from: location } });
                      addToCart(product, qty);
                    }}
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 3h2l.4 2M7 13h10l4-8H5.4" strokeLinecap="round" strokeLinejoin="round" />
                      <circle cx="10" cy="20" r="1" />
                      <circle cx="18" cy="20" r="1" />
                    </svg>
                    Add To Cart
                  </button>

                  <button
                    className={`flex-1 sm:flex-none px-4 py-2 border rounded-md ${inWishlist(product.id) ? "bg-rose-50 border-rose-200 text-rose-600" : "text-gray-700"}`}
                    onClick={() => {
                      if (!isLoggedIn()) return navigate("/login", { state: { from: location } });
                      toggleWishlist(product);
                    }}
                  >
                    {inWishlist(product.id) ? "♥ In Wishlist" : "♡ Wishlist"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="border-t border-gray-200">
          <div className="p-4 sm:p-6 md:p-8">
            <div className="flex overflow-x-auto scrollbar-hide gap-6 border-b border-gray-200 pb-4 text-sm text-gray-600">
              <button
                className={`pb-2 flex-shrink-0 ${tab === "details" ? "text-emerald-700 border-b-2 border-emerald-400" : ""}`}
                onClick={() => setTab("details")}
              >
                Product Details
              </button>
              <button
                className={`pb-2 flex-shrink-0 ${tab === "review" ? "text-emerald-700 border-b-2 border-emerald-400" : ""}`}
                onClick={() => setTab("review")}
              >
                Reviews
              </button>
            </div>

            <div className="mt-6">
              {tab === "details" && (
                <>
                  <h2 className="text-2xl font-bold text-gray-800 mb-3">
                    {product.detailsHeading || "Product Description"}
                  </h2>
                  {/* Show full description only in details tab */}
                  {product.description && (
                    <p className="text-gray-600 mb-6 text-sm sm:text-base">{product.description}</p>
                  )}
                </>
              )}
              {tab === "review" && <ReviewSection productId={product.id} />}
            </div>
          </div>
        </div>
      </div>
      <Banner />
    </div>
  );
}
