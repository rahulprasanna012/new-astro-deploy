import React, { useEffect, useState } from "react";

/* ---------------- helpers ---------------- */
function toMoney(n) {
  const num = Number(n);
  if (!Number.isFinite(num)) return "0.00";
  // If you prefer no decimals for INR, you can switch to:
  // return Math.round(num).toLocaleString("en-IN");
  return num.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/* ---------------- stars ---------------- */
function StarRow({ avg = 0 }) {
  const rounded = Math.round(Number(avg) || 0);
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          className={`w-3 h-3 ${
            i <= rounded ? "text-yellow-400" : "text-gray-300"
          } fill-current`}
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.966a1 1 0 00.95.69h4.173c.969 0 1.371 1.24.588 1.81l-3.375 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.921-.755 1.688-1.54 1.118L10 13.347l-3.872 2.703c-.784.57-1.838-.197-1.539-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.137 9.393c-.783-.57-.38-1.81.588-1.81h4.173a1 1 0 00.95-.69L9.05 2.927z" />
        </svg>
      ))}
    </div>
  );
}

function safeApiBase() {
  const API_PRODUCTS = import.meta.env.VITE_API_URL || ""; // e.g. http://localhost:9000/api
  // If someone set VITE_API_URL=/api/products, trim trailing "/products"
  return API_PRODUCTS.replace(/\/products\/?$/i, "");
}

function ProductCard({
  product,
  onToggleWishlist,
  onAddToCart,
  buttonLabel = "Add to Cart",
}) {
  const productId = product.id || product._id;

  const [avgRating, setAvgRating] = useState(0);
  const [reviewCount, setReviewCount] = useState(0);
  const [mrp, setMrp] = useState(null); // regular/original price

  const API_BASE = safeApiBase();

  // Stock detection with fallbacks
  const stock = Number(product.stock ?? product.quantity ?? 0);
  const outOfStock = stock <= 0;

  // Prefer a reliable image source
  const imgSrc =
    product.img?.url ||
    product.img?.path ||
    product.image ||
    product.images?.[0]?.url ||
    product.images?.[0]?.path ||
    "";

  const title = product.name ?? product.title ?? "Unnamed";
  const priceNum = Number(product.price ?? 0);

  // fetch reviews
  useEffect(() => {
    if (!productId) return;
    const ac = new AbortController();
    (async () => {
      try {
        const r = await fetch(`${API_BASE}/reviews/${productId}`, { signal: ac.signal });
        if (!r.ok) throw new Error("reviews not ok");
        const data = await r.json();
        const reviews = data.reviews || [];
        const count = reviews.length;
        const avg = count
          ? reviews.reduce((s, it) => s + (Number(it.rating) || 0), 0) / count
          : 0;
        setAvgRating(avg);
        setReviewCount(count);
      } catch {
        setAvgRating(0);
        setReviewCount(0);
      }
    })();
    return () => ac.abort();
  }, [productId, API_BASE]);

  // fetch product details to get regularPrice (MRP)
  useEffect(() => {
    if (!productId) return;
    const ac = new AbortController();
    (async () => {
      try {
        const res = await fetch(`${API_BASE}/product/${productId}`, { signal: ac.signal });
        if (!res.ok) throw new Error("product not ok");
        const p = await res.json();
        const regular = Number(p.regularPrice ?? p.original ?? 0);
        setMrp(Number.isFinite(regular) && regular > 0 ? regular : null);
      } catch {
        setMrp(null);
      }
    })();
    return () => ac.abort();
  }, [productId, API_BASE]);

  return (
    <div className="relative bg-white border border-gray-100 rounded-md shadow-sm p-4 flex gap-4 items-start overflow-hidden">
      {/* Wishlist heart */}
      <button
        onClick={onToggleWishlist}
        className="absolute top-3 left-3 bg-white p-1 rounded-full border border-green-100 shadow-sm"
        title="Remove from wishlist"
        aria-label="remove-wishlist"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-4 h-4 text-red-500"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 21s-7-4.434-9-7.5C-1 8.5 5 3 8 6c1.5 1.5 2.5 4 4 4s2.5-2.5 4-4c3-3 9 2.5 5 7.5C19 16.566 12 21 12 21z" />
        </svg>
      </button>

      {/* OOS Ribbon */}
      {outOfStock && (
        <div className="absolute right-0 top-3">
          <div className="transform rotate-45 origin-top-right bg-gray-800 text-white text-[10px] ml-6 py-2 px-6 shadow">
            Out of stock
          </div>
        </div>
      )}

      {/* Image */}
      <div className={`w-28 h-28 flex items-center justify-center p-2 ${outOfStock ? "opacity-60" : ""}`}>
        {imgSrc ? (
          <img src={imgSrc} alt={title} className="object-contain w-full h-full" loading="lazy" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[10px] text-gray-400">
            No image
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex-1 flex flex-col">
        <h3 className="text-sm font-semibold text-gray-800 line-clamp-2">{title}</h3>

        <div className="flex items-center justify-between mt-2">
          {Number.isFinite(mrp) && mrp > 0 ? (
            <p className="text-xs text-gray-400 line-through">₹{toMoney(mrp)}</p>
          ) : (
            <span />
          )}
          <p className="text-sm font-bold text-green-700">₹{toMoney(priceNum)}</p>
        </div>

        {/* Reviews */}
        <div className="mt-2 flex items-center gap-2">
          <StarRow avg={avgRating} />
          <span className="text-xs text-gray-400">
            {avgRating.toFixed(1)} ★ ({reviewCount} {reviewCount === 1 ? "Review" : "Reviews"})
          </span>
        </div>

        <div className="mt-auto pt-3">
          <button
            onClick={(e) => {
              if (outOfStock) return;
              onAddToCart?.(e);
            }}
            disabled={outOfStock}
            aria-disabled={outOfStock}
            className={`w-full text-sm py-2 rounded transition ${
              outOfStock
                ? "bg-gray-200 text-gray-600 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700 text-white"
            }`}
            title={outOfStock ? "This item is currently unavailable" : "Add to cart"}
          >
            {outOfStock ? "Out of stock" : buttonLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
