// src/pages/CartPage.jsx
import React, { useState } from "react";
import { FaTimes } from "react-icons/fa";
import { useShop } from "../../context/ShopContext";
import { useNavigate } from "react-router-dom";
import { isLoggedIn } from "../../utils/auth";

/** Accessible, resilient quantity picker */
function QuantityPicker({ value, onChange, min = 1, max = 10 }) {
  const safeValue = Number.isFinite(Number(value)) ? Number(value) : min;

  const dec = () => onChange(Math.max(min, safeValue - 1));
  const inc = () => onChange(Math.min(max, safeValue + 1));

  const onInput = (e) => {
    const v = Number(String(e.target.value).replace(/\D+/g, ""));
    if (Number.isFinite(v)) onChange(Math.min(max, Math.max(min, v || min)));
  };

  return (
    <div className="inline-flex items-stretch border rounded-md overflow-hidden">
      <div className="flex items-center px-3 text-sm w-12 justify-center">
        {String(value).padStart(2, "0")}
      </div>
      <div className="flex flex-col border-l">
        <button
          onClick={inc}
          className="px-3 py-1.5 leading-none text-xs hover:bg-gray-100 active:bg-gray-200 md:px-2 md:py-[3px]"
          aria-label="increase"
        >
          ▲
        </button>
        <button
          onClick={dec}
          className="px-3 py-1.5 leading-none text-xs hover:bg-gray-100 active:bg-gray-200 md:px-2 md:py-[3px]"
          aria-label="decrease"
        >
          ▼
        </button>
      </div>
    </div>
  );
}

export default function CartPage() {
  const {
    cart,
    setQty,
    removeFromCart,
    clearCart,
    subtotal,
    coupon,
    discount,
    totalAfterDiscount,
    applyCoupon,
  } = useShop();

  const navigate = useNavigate();

  // coupon UI state
  const [couponCode, setCouponCode] = useState("");
  const [couponMsg, setCouponMsg] = useState(null);
  const [loadingCoupon, setLoadingCoupon] = useState(false);

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }
    if (!isLoggedIn()) {
      navigate("/login", { state: { from: "/checkout" }, replace: true });
      return;
    }
    navigate("/checkout");
  };

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) {
      setCouponMsg({ type: "err", text: "Please enter a coupon code." });
      setTimeout(() => setCouponMsg(null), 3000);
      return;
    }
    setLoadingCoupon(true);
    setCouponMsg(null);
    try {
      const res = await applyCoupon(couponCode.trim());
      if (res.ok) setCouponMsg({ type: "ok", text: "Coupon applied!" });
      else setCouponMsg({ type: "err", text: res.message || "Failed to apply coupon" });
    } catch (e) {
      setCouponMsg({ type: "err", text: e?.message || "Failed to apply coupon" });
    } finally {
      setLoadingCoupon(false);
      setTimeout(() => setCouponMsg(null), 4000);
    }
  };


  return (
    <div className="min-h-screen py-8 md:py-12 px-4 md:px-6 bg-gradient-to-r from-emerald-100 via-white to-amber-50">
      <div className="max-w-[1100px] mx-auto">
        {/* header (hidden on mobile) */}
        <div className="hidden md:grid grid-cols-4 bg-white border border-gray-200 rounded-md shadow-sm text-sm">
          <div className="p-3 font-semibold text-gray-700">Product</div>
          <div className="p-3 font-semibold text-gray-700">Price</div>
          <div className="p-3 font-semibold text-gray-700">Quantity</div>
          <div className="p-3 font-semibold text-gray-700">Subtotal</div>
        </div>

        {/* rows */}
        <div className="space-y-4 md:space-y-6 mt-4 md:mt-6">
          {cart.length === 0 && (
            <div className="bg-white border border-gray-200 rounded shadow-sm p-6 text-sm text-gray-600">
              Your cart is empty.
            </div>
          )}

          {cart.map((item) => (
            <div
              key={item.id}
              className="
                bg-white border border-gray-200 rounded shadow-sm
                p-4 md:p-6
                md:grid md:grid-cols-4 md:items-center md:gap-4
              "
            >
              {/* Product (mobile: row with image, title, remove on right) */}
              <div className="flex items-center gap-3 md:gap-3 md:col-span-1">
                <button
                  onClick={() => removeFromCart(item.id)}
                  title="Remove"
                  className="
                    w-8 h-8 md:w-7 md:h-7 rounded-full flex items-center justify-center
                    bg-red-500 text-white text-xs shrink-0
                    hover:bg-red-600 active:bg-red-700
                  "
                  aria-label={`Remove ${item.title}`}
                >
                  <FaTimes size={10} />
                </button>

                <img
                  src={
                    item.image.url ||
                    "https://cdn-icons-png.flaticon.com/512/415/415733.png"
                  }
                  alt={item.title}
                  className="w-12 h-12 md:w-10 md:h-10 object-contain"
                  loading="lazy"
                />

                <div className="text-sm text-gray-800 line-clamp-2">
                  {item.title}
                </div>
              </div>

              {/* Price (mobile: show label) */}
              <div className="mt-3 md:mt-0">
                <div className="md:hidden text-xs text-gray-500 mb-1">Price</div>
                <div className="text-sm text-gray-700">
                  ₹ {Number(item.price).toFixed(2)}
                </div>
              </div>

              {/* Quantity (mobile: show label and make picker a bit bigger) */}
              <div className="mt-3 md:mt-0">
                <div className="md:hidden text-xs text-gray-500 mb-1">Quantity</div>
                <div className="scale-110 origin-left md:scale-100">
                  <QuantityPicker
                    value={item.qty}
                    onChange={(v) => setQty(item.id, v)}
                    min={1}
                    max={10}
                  />
                </div>
              </div>

              {/* Subtotal (mobile: show label) */}
              <div className="mt-3 md:mt-0">
                <div className="md:hidden text-xs text-gray-500 mb-1">Subtotal</div>
                <div className="text-sm text-gray-700">
                  ₹ {(Number(item.price) * Number(item.qty)).toFixed(2)}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* action row */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 md:gap-0 mt-6">
          <button
            onClick={() => {
              navigate("/products");
            }}
            className="
              w-full md:w-auto px-5 py-2 rounded border cursor-pointer bg-white shadow-sm
              text-gray-700 hover:bg-gray-50
            "
          >
            Return To Shop
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={clearCart}
              disabled={cart.length === 0}
              className={`w-full md:w-auto px-6 py-2 rounded shadow ${
                cart.length === 0
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Clear Cart
            </button>
          </div>
        </div>

        {/* totals */}
        <div className="flex flex-col md:flex-row items-stretch md:items-start gap-4 md:gap-8 mt-6 md:mt-8">
          {/* coupon */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <input
              className="flex-1 md:flex-none md:w-64 px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="Coupon Code"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
            />
            <button
              type="button"
              onClick={handleApplyCoupon}
              disabled={loadingCoupon}
              className={`px-4 py-2 rounded-md text-white ${
                loadingCoupon
                  ? "bg-emerald-300 cursor-not-allowed"
                  : "bg-emerald-600 hover:bg-emerald-700"
              }`}
            >
              {loadingCoupon ? "Applying..." : "Apply Coupon"}
            </button>
          </div>

          {couponMsg && (
            <p
              className={`text-sm ${
                couponMsg.type === "ok" ? "text-emerald-700" : "text-red-600"
              }`}
            >
              {couponMsg.text}
            </p>
          )}

          <div className="flex-1" />

          {/* summary (mobile: full width) */}
          <div className="w-full md:w-[320px] bg-white border border-gray-200 rounded shadow-sm p-5">
            <h3 className="font-semibold text-lg mb-3">Cart Total</h3>
            <div className="flex justify-between py-2">
              <span className="text-sm text-gray-600">Subtotal:</span>
              <span className="text-sm text-gray-700">₹ {subtotal.toFixed(2)}</span>
            </div>

            {coupon && (
              <div className="flex justify-between py-2 text-sm text-emerald-700">
                <span>
                  Discount ({coupon.code})
                  {coupon.discountType === "percentage"
                    ? ` (${coupon.discountValue}%)`
                    : ""}
                  :
                </span>
                <span>- ₹ {discount.toFixed(2)}</span>
              </div>
            )}

            

            <div className="flex justify-between py-3">
              <span className="font-semibold">Total:</span>
              <span className="font-semibold">₹ {totalAfterDiscount.toFixed(2)}</span>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              disabled={cart.length === 0}
              className={`mt-3 w-full py-2 rounded text-white ${
                cart.length === 0
                  ? "bg-emerald-300 cursor-not-allowed"
                  : "bg-emerald-600 hover:bg-emerald-700"
              }`}
            >
              Proceed to checkout
            </button>

            {cart.length > 0 && !isLoggedIn() && (
              <p className="mt-2 text-xs text-amber-600">
                You need to log in to complete your purchase.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
