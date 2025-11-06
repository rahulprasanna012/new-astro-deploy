import React, { useMemo, useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useShop } from "../../context/ShopContext";
import { isLoggedIn } from "../../utils/auth";

function IconHeart({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}
function IconChevronLeft({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function IconChevronRight({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Stars({ value = 0, size = "w-4 h-4" }) {
  const full = Math.floor(value);
  const half = value - full >= 0.5;
  return (
    <div className="flex items-center gap-0.5 text-amber-400">
      {[1, 2, 3, 4, 5].map((i) => {
        const filled = i <= full;
        const showHalf = i === full + 1 && half;
        return (
          <svg key={i} className={`${size} ${filled || showHalf ? "text-amber-400" : "text-gray-300"}`} viewBox="0 0 20 20" fill="currentColor" aria-hidden>
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.975a1 1 0 00.95.69h4.18c.969 0 1.371 1.24.588 1.81l-3.383 2.46a1 1 0 00-.364 1.118l1.287 3.976c.3.921-.755 1.688-1.54 1.118l-3.384-2.46a1 1 0 00-1.176 0l-3.384 2.46c-.784.57-1.838-.197-1.54-1.118l1.286-3.976a1 1 0 00-.364-1.118L2.044 9.402c-.783-.57-.38-1.81.588-1.81h4.18a1 1 0 00.95-.69L9.05 2.927z" />
          </svg>
        );
      })}
    </div>
  );
}

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("new");
  const [selectedCats, setSelectedCats] = useState(new Set());
  const [fullMin, setFullMin] = useState(0);
  const [fullMax, setFullMax] = useState(30000);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(30000);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [categories, setCategories] = useState([]);

  const perPage = 9;

  const navigate = useNavigate();
  const location = useLocation();
  const { addToCart, toggleWishlist, inWishlist, inCart } = useShop();

  // Fetch products from API (server-side filters)
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const params = new URLSearchParams({
          page,
          limit: perPage,
          sort: sortBy,
          search: query,
          minPrice,
          maxPrice,
          category: "Products",
        });

        const res = await fetch(`${import.meta.env.VITE_API_URL}/product?${params}`, {
          method: "GET",
          headers: { Accept: "application/json", "Content-Type": "application/json" },
          credentials: "include",
        });

        if (res.status === 401) {
          setProducts([]);
          return navigate("/login", { state: { from: location } });
        }
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const data = await res.json();

        // Normalize for UI (keep your original shape where possible)
        const normalize = (p) => ({
          id: p._id ?? p.id,
          title: p.title ?? p.name ?? "Unnamed",
          category: p.category ?? "",
          price: typeof p.price === "number"
            ? p.price
            : (typeof p.salePrice === "number" ? p.salePrice : (typeof p.regularPrice === "number" ? p.regularPrice : 0)),
          regularPrice: typeof p.regularPrice === "number" ? p.regularPrice : 0,
          original: typeof p.regularPrice === "number" ? p.regularPrice : (p.price ?? 0),
          image: p.images?.[0]?.url ?? p.images?.[0]?.path ?? p.image ?? "",
          featured: p.featured ?? false,
          slug: p.slug ?? p._id ?? p.id,
          stock: p.stock ?? p.quantity ?? 0,
          avgRating: p.avgRating ?? 0,
          reviewCount: p.reviewCount ?? 0,
          ...p,
        });

        const normalized = (data.products || []).map(normalize);
        setProducts(normalized);

        // categories + global price range from API
        if (Array.isArray(data.categories)) setCategories(data.categories);
        if (data.priceRange) {
          const gMin = Number(data.priceRange.min) || 0;
          const gMax = Number(data.priceRange.max) || 0;
          setFullMin(gMin);
          setFullMax(gMax);
          // If current range is outside global, clamp once on first load
          setMinPrice((prev) => Math.max(gMin, Math.min(prev, gMax)));
          setMaxPrice((prev) => Math.min(gMax, Math.max(prev, gMin)));
          if (page === 1 && prevIsUnset(minPrice, maxPrice)) {
            setMinPrice(gMin);
            setMaxPrice(gMax);
          }
        }

        setTotalPages(Number(data.pages) || 1);
      } catch (err) {
        console.error("Products fetch failed:", err);
        setProducts([]);
        setTotalPages(1);
      }
    };

    fetchProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, sortBy, query, minPrice, maxPrice, selectedCats]);

  // helper: check if user hasn't moved sliders (initial)
  const prevIsUnset = (min, max) => !(Number(min) > 0 || Number(max) < 30000);

  const toggleCategory = (cat) => {
    const next = new Set(selectedCats);
    next.has(cat) ? next.delete(cat) : next.add(cat);
    setSelectedCats(next);
    setPage(1);
  };

  const clearFilters = () => {
    setSelectedCats(new Set());
    setMinPrice(fullMin);
    setMaxPrice(fullMax);
    setQuery("");
    setSortBy("new");
    setPage(1);
  };

  const onMinChange = (value) => {
    const num = Math.min(Number(value), maxPrice);
    setMinPrice(num);
    setPage(1);
  };
  const onMaxChange = (value) => {
    const num = Math.max(Number(value), minPrice);
    setMaxPrice(num);
    setPage(1);
  };

  // Guard for slider division-by-zero when fullMax === fullMin
  const priceSpan = Math.max(1, fullMax - fullMin);
  const leftPct = ((minPrice - fullMin) / priceSpan) * 100;
  const rightPct = (1 - (maxPrice - fullMin) / priceSpan) * 100;

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <header className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800">
          Our <span className="text-green-600">Products</span>
        </h2>
        <p className="text-sm text-gray-500">Get Genuine Astrological Products</p>
      </header>

      <div className="grid grid-cols-12 gap-6">
        {/* Sidebar */}
        <aside className="col-span-12 lg:col-span-3">
          <div className="bg-green-50 rounded-lg border p-5 sticky top-6">
            {/* Search */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-800 mb-3">Search</h3>
              <input
                value={query}
                onChange={(e) => { setQuery(e.target.value); setPage(1); }}
                placeholder="Search by name or category"
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-600"
              />
            </div>
            {/* Sort */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-800 mb-3">Sort By</h3>
              {["new", "old", "low", "high"].map((opt) => (
                <label key={opt} className="block text-sm text-gray-700">
                  <input
                    type="radio"
                    name="sort"
                    value={opt}
                    checked={sortBy === opt}
                    onChange={() => { setSortBy(opt); setPage(1); }}
                    className="mr-2 accent-green-600"
                  />
                  {opt === "new" ? "Newest" : opt === "old" ? "Oldest" : opt === "low" ? "Price: Low to High" : "Price: High to Low"}
                </label>
              ))}
            </div>
            {/* Category */}
            {/* <div className="mb-6">
              <h3 className="font-semibold text-gray-800 mb-3">Category</h3>
              {categories.length === 0 && <p className="text-xs text-gray-500">No categories</p>}
              {categories.map((cat) => (
                <label key={cat} className="block text-sm text-gray-700">
                  <input
                    type="checkbox"
                    checked={selectedCats.has(cat)}
                    onChange={() => toggleCategory(cat)}
                    className="mr-2 accent-green-600"
                  />
                  {cat}
                </label>
              ))}
            </div> */}
            {/* Price Range */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-800 mb-3">Price Range</h3>
              <div className="relative h-6">
                <div className="absolute inset-0 bg-green-200 h-2 rounded" />
                <div
                  className="absolute top-1/2 -translate-y-1/2 h-2 bg-green-600 rounded"
                  style={{ left: `${leftPct}%`, right: `${rightPct}%` }}
                />
                <input
                  type="range"
                  min={fullMin}
                  max={fullMax}
                  value={minPrice}
                  onChange={(e) => onMinChange(e.target.value)}
                  className="absolute w-full top-0 h-6 bg-transparent appearance-none accent-green-600"
                />
                <input
                  type="range"
                  min={fullMin}
                  max={fullMax}
                  value={maxPrice}
                  onChange={(e) => onMaxChange(e.target.value)}
                  className="absolute w-full top-0 h-6 bg-transparent appearance-none accent-green-600"
                />
              </div>
              <div className="flex justify-between text-xs text-green-700 mt-2">
                <span>₹{Number(minPrice).toLocaleString()}</span>
                <span>₹{Number(maxPrice).toLocaleString()}</span>
              </div>
            </div>
            {/* Buttons */}
            <div className="flex items-center justify-between">
              <button
                onClick={() => setPage(1)}
                className="bg-green-600 hover:bg-green-700 text-white py-2 px-6 rounded text-sm font-medium"
              >
                Apply
              </button>
              <button onClick={clearFilters} className="text-green-600 text-sm font-medium hover:underline">
                Clear
              </button>
            </div>
          </div>
        </aside>

        {/* Main */}
        <main className="col-span-12 lg:col-span-9">
          <div className="flex items-center justify-between mb-4 text-sm text-gray-600">
            <p>Page {page} of {totalPages}</p>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {products.map((product) => {
              const wished = inWishlist(product.id);
              const inCartAlready = inCart(product.id);
              const outOfStock = (Number(product.stock) || 0) <= 0;

              return (
                <Link key={product.id} to={`/products/${product.slug}`} className="block group">
                  <article className="bg-white border rounded-lg shadow-sm relative overflow-hidden hover:shadow-md transition-shadow">
                    {/* Wishlist heart */}
                    <button
                      type="button"
                      className="absolute cursor-pointer left-3 top-3 bg-white rounded-full p-1 shadow z-10"
                      onClick={(e) => {
                        e.preventDefault();
                        if (!isLoggedIn()) return navigate("/login", { state: { from: location } });
                        toggleWishlist(product);
                      }}
                      title={wished ? "Remove from wishlist" : "Add to wishlist"}
                    >
                      <IconHeart className={`w-4 h-4 ${wished ? "text-red-500" : "text-green-600"}`} />
                    </button>

                    {/* Out of stock ribbon */}
                    {outOfStock && (
                      <div className="absolute right-0 top-3">
                        <div className="transform rotate-45 origin-top-right bg-gray-800 text-white text-xs ml-6 py-4 px-8 shadow">
                          Out of stock
                        </div>
                      </div>
                    )}

                    <div className="p-4">
                      <div className={`w-full h-40 mb-4 flex items-center justify-center bg-gray-50 rounded ${outOfStock ? "opacity-60" : ""}`}>
                        <img src={product.image} alt={product.title} className="object-contain h-full" loading="lazy" />
                      </div>

                      <h4 className="text-sm font-semibold text-gray-800 mb-1 truncate">{product.title}</h4>

                      <div className="flex items-baseline gap-3 mb-2">
                        <div className="text-lg font-bold text-green-700">₹{Number(product.price).toLocaleString()}</div>
                        {product.original > product.price && (
                          <div className="text-sm line-through text-gray-400">₹{Number(product.original).toLocaleString()}</div>
                        )}
                      </div>

                      {/* ⭐ Rating (placeholder, from API if you add it) */}
                      <div className="flex items-center gap-2 text-xs text-gray-600 mb-3">
                        <Stars value={product.avgRating || 0} />
                        {product.reviewCount > 0 ? (
                          <span>{product.avgRating} ({product.reviewCount})</span>
                        ) : (
                          <span>No ratings yet</span>
                        )}
                      </div>

                      <button
                        type="button"
                        className={`w-full py-2 rounded text-sm font-medium transition ${
                          outOfStock
                            ? "bg-gray-200 text-gray-600 cursor-not-allowed"
                            : inCartAlready
                            ? "bg-gray-300 text-gray-700 cursor-default"
                            : "bg-green-600 hover:bg-green-700 text-white"
                        }`}
                        onClick={(e) => {
                          e.preventDefault();
                          if (outOfStock) return;
                          if (!isLoggedIn()) return navigate("/login", { state: { from: location } });
                          if (!inCartAlready) addToCart(product, 1);
                        }}
                        disabled={outOfStock || inCartAlready}
                        aria-disabled={outOfStock || inCartAlready}
                      >
                        {outOfStock
                          ? "Out of stock"
                          : isLoggedIn()
                          ? (inCartAlready ? "Added" : "Add to Cart")
                          : "Login"}
                      </button>
                    </div>
                  </article>
                </Link>
              );
            })}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-8">
              <button
                className="px-3 py-2 border rounded disabled:opacity-40"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                aria-label="Previous page"
              >
                <IconChevronLeft />
              </button>
              <span className="text-sm text-gray-700">Page {page} of {totalPages}</span>
              <button
                className="px-3 py-2 border rounded disabled:opacity-40"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                aria-label="Next page"
              >
                <IconChevronRight />
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
