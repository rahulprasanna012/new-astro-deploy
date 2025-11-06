import { useEffect, useMemo, useState } from "react";
import { isLoggedIn, getAuthHeaders } from "../../utils/auth";
import { useNavigate, useLocation } from "react-router-dom";

const API_BASE = import.meta.env.VITE_API_URL?.replace(/\/$/, "");

export default function ReviewSection({ productId }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [text, setText] = useState("");

  const [reviews, setReviews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  function IconStar({ filled, className = "w-5 h-5" }) {
    return (
      <svg
        className={`${className} ${filled ? "text-amber-400" : "text-gray-300"}`}
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.975a1 1 0 00.95.69h4.18c.969 0 1.371 1.24.588 1.81l-3.383 2.46a1 1 0 00-.364 1.118l1.287 3.976c.3.921-.755 1.688-1.54 1.118l-3.384-2.46a1 1 0 00-1.176 0l-3.384 2.46c-.784.57-1.838-.197-1.54-1.118l1.286-3.976a1 1 0 00-.364-1.118L2.044 9.402c-.783-.57-.38-1.81.588-1.81h4.18a1 1 0 00.95-.69L9.05 2.927z" />
      </svg>
    );
  }

  const formatDate = (iso) => {
    try {
      return new Date(iso).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch {
      return iso;
    }
  };

  const avgRating = useMemo(() => {
    if (!reviews.length) return 0;
    const sum = reviews.reduce((s, r) => s + (Number(r.rating) || 0), 0);
    return Math.round((sum / reviews.length) * 10) / 10;
  }, [reviews]);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setIsLoading(true);
      setError("");
      try {
        const res = await fetch(`${API_BASE}/reviews/${productId}`, {
          headers: { Accept: "application/json" },
          credentials: "include", // send cookies as well
        });
        if (!res.ok) throw new Error(`Failed to fetch reviews (${res.status})`);
        const data = await res.json();
        if (!cancelled) setReviews(Array.isArray(data.reviews) ? data.reviews : []);
      } catch (e) {
        if (!cancelled) setError(e.message || "Failed to load reviews");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [productId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isLoggedIn()) return navigate("/login", { state: { from: location } });
    if (!text.trim() || rating === 0) return alert("Please add text and rating.");

    setIsSubmitting(true);
    setError("");

    const tempId = `tmp-${Date.now()}`;
    const optimistic = {
      id: tempId, name: "You", rating, text,
      date: new Date().toISOString(), _optimistic: true,
    };
    setReviews((prev) => [optimistic, ...prev]);

    try {
      const res = await fetch(`${API_BASE}/reviews/${productId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...getAuthHeaders() },
        body: JSON.stringify({ rating, text }),
        credentials: "include",
      });

      if (!res.ok) {
        const t = await res.text();
        throw new Error(t || `Failed to submit review (${res.status})`);
      }

      const data = await res.json();
      const saved = data.review || optimistic;

      setReviews((prev) => {
        const withoutTmp = prev.filter((r) => r.id !== tempId);
        return [saved, ...withoutTmp];
      });
      setText(""); setRating(0);
    } catch (e) {
      setReviews((prev) => prev.filter((r) => r.id !== tempId));
      setError(e.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mt-6 text-gray-700">
      <h3 className="text-xl font-semibold mb-4">Customer Reviews</h3>

      {error && (
        <div className="mb-4 border border-red-300 bg-red-50 text-red-700 p-2 rounded">
          {error}
        </div>
      )}

      {isLoading ? (
        <p>Loading...</p>
      ) : reviews.length === 0 ? (
        <p>No reviews yet. Be the first to review this product.</p>
      ) : (
        <div className="space-y-4 mb-8">
          {reviews.map((r) => (
            <div key={r.id} className={`border rounded-md p-4 ${r._optimistic ? "bg-amber-50" : "bg-gray-50"}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-amber-400">
                  {[1, 2, 3, 4, 5].map((i) => <IconStar key={i} filled={i <= (Number(r.rating)||0)} />)}
                </div>
                <span className="text-sm text-gray-500">{formatDate(r.date)}</span>
              </div>
              <p className="font-semibold text-gray-800">{r.name || "Anonymous"}</p>
              <p>{r.text}</p>
            </div>
          ))}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4 bg-gray-50 p-4 rounded-md border">
        <h4 className="font-medium text-gray-800">Leave a Review</h4>
        {!isLoggedIn() ? (
          <button
            type="button"
            onClick={() => navigate("/login", { state: { from: location } })}
            className="w-full py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700"
          >
            Sign in to write a review
          </button>
        ) : (
          <>
            <div className="flex items-center gap-1">
              {[1,2,3,4,5].map((i) => (
                <button type="button" key={i} onClick={() => setRating(i)}
                        onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(0)}>
                  <IconStar filled={i <= (hover || rating)} />
                </button>
              ))}
              <span className="ml-2 text-sm text-gray-600">{rating ? `${rating} / 5` : "Select rating"}</span>
            </div>
            <textarea
              value={text} onChange={(e)=>setText(e.target.value)} rows={3}
              className="w-full border rounded-md p-2" placeholder="Write your review..." />
            <button type="submit" disabled={isSubmitting}
              className={`px-4 py-2 text-white rounded-md w-full sm:w-auto ${isSubmitting ? "bg-emerald-400 cursor-not-allowed" : "bg-emerald-600 hover:bg-emerald-700"}`}>
              {isSubmitting ? "Submitting..." : "Submit Review"}
            </button>
          </>
        )}
      </form>
    </div>
  );
}
