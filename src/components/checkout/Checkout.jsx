import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useShop } from "../../context/ShopContext";
import { isLoggedIn } from "../../utils/auth";
import axios from "axios";
import Cookies from "js-cookie";

/* -------------------- Auth helpers -------------------- */
const getToken = () =>
  Cookies.get("token") || localStorage.getItem("token") || "";
const getAuthHeaders = () => {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

/* -------------------- Utils -------------------- */
const toPosInt = (v) => {
  const n = Number(v);
  return Math.max(1, Math.floor(Number.isFinite(n) && n > 0 ? n : 1));
};
const toMoney = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0);
const isObjectId = (v) => typeof v === "string" && /^[a-fA-F0-9]{24}$/.test(v);
const resolveProductId = (item) => {
  for (const c of [item._id, item.id, item.productId, item.product])
    if (isObjectId(c)) return c;
  return undefined;
};

/* -------------------- Razorpay loader -------------------- */
async function loadRazorpay() {
  if (window.Razorpay) return true;
  return new Promise((resolve) => {
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });
}

/* -------------------- API roots -------------------- */
const API_ROOT = (import.meta.env.VITE_API_URL || "http://localhost:9000")
  .replace(/\/+$/, "")
  .replace(/\/api\/?$/, "");
const API_ORDERS = `${API_ROOT}/api/orders`;
const API_PAY_CREATE = `${API_ROOT}/api/payments/create`;
const API_PAY_VERIFY = `${API_ROOT}/api/payments/verify`;
const API_USERS = `${API_ROOT}/api/users`;

/* -------------------- Component -------------------- */
export default function Checkout() {
  const navigate = useNavigate();
  const { cart, clearCart } = useShop();

  /* ----- Totals ----- */
  const totalPrice = useMemo(() => {
    if (!cart || !cart.length) return 0;
    return cart.reduce((sum, item) => {
      const price = Number(item.price) || 0;
      const qty = Number(item.qty) || 1;
      return sum + price * qty;
    }, 0);
  }, [cart]);

  const [discount, setDiscount] = useState(0);
  const [coupon, setCoupon] = useState("");
  const [shippingCharge, setShippingCharge] = useState(0);
  const [shippingETA, setShippingETA] = useState(null);

  const finalTotal = useMemo(() => {
    const base = Number(totalPrice) || 0;
    const disc = Number(discount) || 0;
    const ship = Number(shippingCharge) || 0;
    return Math.max(1, base - disc + ship);
  }, [totalPrice, discount, shippingCharge]);

  /* ----- Billing form ----- */
  const [form, setForm] = useState({
    name: "",
    address: "",
    city: "",
    landmark: "",
    state: "",
    postalCode: "", // UI uses postalCode
    phone: "",
    email: "",
    saveInfo: true,
  });

  /* ----- Payment ----- */
  const [payment, setPayment] = useState("razorpay");
  const paymentOptions = [
    { key: "razorpay", label: "Pay Online" },
    { key: "cod", label: "Cash on Delivery" },
  ];

  /* ----- Addresses ----- */
  const [addresses, setAddresses] = useState([]);
  const [selectedAddrId, setSelectedAddrId] = useState(null);

  /* -------------------- Load saved addresses -------------------- */
  useEffect(() => {
    (async () => {
      if (!isLoggedIn()) return;
      try {
        const res = await axios.get(`${API_USERS}/get-addresses`, {
          withCredentials: true,
          headers: getAuthHeaders(),
        });
        const list = Array.isArray(res.data) ? res.data : [];
        setAddresses(list);
        if (list.length) {
          setSelectedAddrId(list[0]._id);
          const a = list[0];
          setForm((f) => ({
            ...f,
            name: a.name || f.name,
            address: a.street || f.address,
            landmark: a.landmark || f.landmark,
            city: a.city || f.city,
            state: a.state || f.state,
            postalCode: a.postalCode || f.postalCode,
            phone: a.phone || f.phone,
            email: a.email || f.email,
          }));
        }
      } catch (e) {
        console.error("Fetch addresses error:", e?.response?.data || e);
      }
    })();
  }, []);

  /* -------------------- Shipping quote -------------------- */
  const parcel = useMemo(() => {
    const defaultWeight = 0.5;
    const weight = (cart || []).reduce((sum, item) => {
      const w = Number(item?.weight) || defaultWeight;
      const q = Math.max(1, Number(item?.qty) || 1);
      return sum + w * q;
    }, 0);
    return { weight: Math.max(0.2, weight), length: 20, breadth: 15, height: 10 };
  }, [cart]);

  useEffect(() => {
    if (!addresses.length || !selectedAddrId) return;
    const addr = addresses.find((a) => a._id === selectedAddrId);
    if (!addr?.postalCode || addr.postalCode.length < 5) return;
     const itemsResolved = cart.map((i) => ({
      product: resolveProductId(i),
      title: i.title,
      qty: toPosInt(i.qty),
      price: toMoney(i.price),
    }));

    (async () => {
      try {
        const res = await axios.post(
          `${API_ROOT}/api/admin/shipping/quote`,
          {
            destPincode: addr.postalCode,
            items:itemsResolved,
            cod: payment === "cod",
            orderAmount: totalPrice,
          },
          { withCredentials: true, headers: getAuthHeaders() }
        );

        const best = res.data?.best;
        setShippingCharge(Number(best?.rate || res.data?.amount || 0));
        setShippingETA(best?.etd || null);
      } catch (err) {
        console.error("Shipping quote error:", err?.response?.data || err);
        setShippingCharge(0);
        setShippingETA(null);
      }
    })();
  }, [addresses, selectedAddrId, totalPrice, payment, parcel]);

  /* -------------------- Coupon -------------------- */
  const applyCoupon = () => {
    const code = coupon.trim().toLowerCase();
    if (code === "astro10") {
      setDiscount(toMoney(totalPrice) * 0.1);
      alert("Coupon applied: 10% off");
    } else {
      setDiscount(0);
      alert("Invalid or expired coupon code.");
    }
  };

  /* -------------------- Submit Order -------------------- */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isLoggedIn())
      return navigate("/login", { state: { from: "/checkout" } });
    if (!cart || cart.length === 0) return alert("Your cart is empty.");

    const picked = addresses.find((x) => x._id === selectedAddrId);

    // Normalize to the schema the backend expects (requires "pincode")
    const shippingAddress = picked
      ? {
          name: picked.name,
          address: picked.street,
          city: picked.city,
          landmark: form.landmark,
          state: picked.state,
          pincode: String(picked.postalCode || picked.pincode || "").trim(),
          phone: picked.phone,
          email: form.email,
        }
      : {
          name: form.name,
          address: form.address,
          city: form.city,
          landmark: form.landmark,
          state: form.state,
          pincode: String(form.postalCode || form.pincode || "").trim(),
          phone: form.phone,
          email: form.email,
        };

    // quick client validation so server doesn't 400
    if (!/^\d{6}$/.test(shippingAddress.pincode)) {
      alert("Please enter a valid 6-digit pincode.");
      return;
    }

    const itemsResolved = cart.map((i) => ({
      product: resolveProductId(i),
      title: i.title,
      qty: toPosInt(i.qty),
      price: toMoney(i.price),
    }));

    try {
      const orderData = {
        items: itemsResolved,
        totalAmount: toMoney(finalTotal),
        shippingAddress,
        paymentMethod: payment,
        shippingCharge,
        shippingETA,
        cod: payment === "cod",
        coupon: discount > 0 ? coupon : undefined,
      };

      const orderRes = await axios.post(API_ORDERS, orderData, {
        withCredentials: true,
        headers: { ...getAuthHeaders(), "Content-Type": "application/json" },
      });

      const order = orderRes.data?.order || orderRes.data;

      // COD flow
      if (payment === "cod") {
        alert("Order placed successfully with Cash on Delivery!");
        clearCart();
        return navigate("/orders");
      }

      // Razorpay flow
      const loaded = await loadRazorpay();
      if (!loaded) throw new Error("Unable to load Razorpay script.");

      const payload = { orderId: order._id, amount: toMoney(finalTotal) };
      const payRes = await axios.post(API_PAY_CREATE, payload, {
        withCredentials: true,
        headers: { ...getAuthHeaders(), "Content-Type": "application/json" },
      });

      const { razorpayOrder, key } = payRes.data || {};
      if (!razorpayOrder?.id || !key)
        throw new Error("Payment order creation failed on server.");

      const options = {
        key,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        name: "Astro Store",
        description: "Order Payment",
        order_id: razorpayOrder.id,
        handler: async (response) => {
          await axios.post(
            API_PAY_VERIFY,
            { ...response, orderId: order._id },
            {
              withCredentials: true,
              headers: { ...getAuthHeaders(), "Content-Type": "application/json" },
            }
          );
          alert("Payment successful! Your order has been placed.");
          clearCart();
          navigate("/orders");
        },
        prefill: {
          name: shippingAddress.name,
          email: shippingAddress.email,
          contact: shippingAddress.phone,
        },
        theme: { color: "#16a34a" },
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", (r) =>
        alert(`Payment failed: ${r.error.description}`)
      );
      rzp.open();
    } catch (err) {
      console.error("CHECKOUT ERROR:", err?.response?.data || err);
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        err?.message ||
        "Checkout error. Please try again.";
      alert(msg);
    }
  };

  /* -------------------- UI -------------------- */
  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-semibold text-gray-800 mb-8">Checkout</h1>
        <div className="grid md:grid-cols-3 gap-10">
          {/* ---------- Left ---------- */}
          <form onSubmit={handleSubmit} className="md:col-span-2 space-y-6">
            <div className="bg-white shadow rounded-lg p-6">
              <h2 className="text-xl font-semibold">Shipping Address</h2>
              {addresses.length > 0 ? (
                <div className="mt-4 space-y-3">
                  {addresses.map((a) => (
                    <label
                      key={a._id}
                      className="flex items-start gap-3 border rounded-md p-3 cursor-pointer hover:bg-emerald-50/40"
                    >
                      <input
                        type="radio"
                        name="savedAddress"
                        checked={selectedAddrId === a._id}
                        onChange={() => setSelectedAddrId(a._id)}
                        className="mt-1 accent-emerald-600"
                       
                      />
                      <div className="text-sm text-gray-800">
                        <div className="font-medium">{a.name}</div>
                        <div>{a.street}</div>
                        <div>
                          {a.city}, {a.state}, {a.country} {a.postalCode}
                        </div>
                        <div>Phone: {a.phone}</div>
                          <div>Email: {a.email}</div>
                      </div>
                    </label>
                  ))}
                </div>
              ):<Link to="/profile" className="text-sm text-blue-600 hover:underline">Add a new address</Link>}
            </div>

            {/* Billing details */}
            <div className="bg-white shadow rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4">Billing Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  ["name", "Name*"],
                  ["address", "Address*"],
                  ["landmark", "Landmark"],
                  ["city", "City*"],
                  ["state", "State*"],
                  ["postalCode", "Pincode*"],
                  ["phone", "Phone*"],
                  ["email", "Email*"],
                ].map(([key, label]) => (
                  <div key={key}>
                    <label className="block text-sm font-medium mb-1">
                      {label}
                    </label>
                    <input
                      name={key}
                      value={form[key]}
                      onChange={(e) =>
                        
                        setForm({ ...form, [key]: e.target.value })
                      }

                      disabled={true}

                      required={key !== "landmark"}
                      className="w-full border rounded-md px-3 py-2"
                      type={
                        key === "email"
                          ? "email"
                          : key === "phone"
                          ? "tel"
                          : "text"
                      }
                    />
                  </div>
                ))}
              </div>

              <button
              
                type="submit"
                className="mt-6 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-md font-medium"
              >
                Place Order
              </button>
            </div>
          </form>

          {/* ---------- Right ---------- */}
          <aside className="bg-white shadow rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Your Order</h2>
            <div className="divide-y divide-gray-200 mb-4">
              {cart.map((item) => (
                <div
                  key={item._id || item.id || item.slug}
                  className="flex items-center justify-between py-2"
                >
                  <span className="text-sm text-gray-700">
                    {item.title} x {item.qty}
                  </span>
                  <span className="text-gray-800 font-medium">
                    ₹{(toMoney(item.price) * toPosInt(item.qty)).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-2">
              {paymentOptions.map((opt) => (
                <label key={opt.key} className="flex items-center gap-2 text-sm">
                  <input
                    type="radio"
                    name="payment"
                    checked={payment === opt.key}
                    onChange={() => setPayment(opt.key)}
                    className="accent-green-600"
                  />
                  {opt.label}
                </label>
              ))}
            </div>

            <div className="mt-4 flex gap-2">
              <input
                type="text"
                placeholder="Coupon code"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                className="flex-1 border rounded-md px-3 py-2"
              />
              <button
                onClick={applyCoupon}
                type="button"
                className="bg-green-600 hover:bg-green-700 text-white px-4 rounded-md"
              >
                Apply
              </button>
            </div>

            <div className="mt-6 border-t pt-4 text-sm text-gray-700 space-y-1">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{toMoney(totalPrice).toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Discount</span>
                <span>- ₹{toMoney(discount).toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>
                  Shipping {shippingETA ? `(ETA ${shippingETA} days)` : ""}
                  {payment === "cod" && (
                    <span className="ml-1 text-xs text-gray-500">
                      (includes COD fee)
                    </span>
                  )}
                </span>
                <span>₹{toMoney(shippingCharge).toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-semibold text-gray-900 mt-2">
                <span>Total</span>
                <span>₹{toMoney(finalTotal).toFixed(2)}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
