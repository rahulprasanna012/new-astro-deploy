// src/pages/Profile.jsx
import React, { useEffect, useMemo, useState } from "react";
import Cookies from "js-cookie";
import { Link, useNavigate } from "react-router-dom";
import { isLoggedIn } from "../../utils/auth";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:9000/api";

// --- API endpoints
const GET_PROFILE_URL     = `${API_BASE}/users/get-profile`;
const GET_ORDERS_URL      = `${API_BASE}/orders`;
const UPDATE_PROFILE_URL  = `${API_BASE}/users/update-profile`;
const CHANGE_PASSWORD_URL = `${API_BASE}/users/change-password`;
const ADDRESSES_URL       = `${API_BASE}/addresses`;

/* ---------------- API helpers ---------------- */

// send BOTH headers so prod proxies/middleware can't drop auth
const authHeaders = () => {
  const token = Cookies.get("token") || localStorage.getItem("token");
  const base = { Accept: "application/json" };
  return token
    ? { ...base, Authorization: `Bearer ${token}`, "x-auth-token": token }
    : base;
};

const authedFetch = (url, opts = {}) =>
  fetch(url, {
    credentials: "include",
    headers: { ...authHeaders(), ...(opts.headers || {}) },
    ...opts,
  });

// profile
async function fetchProfile() {
  const res = await authedFetch(GET_PROFILE_URL);
  if (!res.ok) throw new Error("Failed to fetch profile");
  return res.json();
}

// orders
async function fetchOrders() {
  try {
    const res = await authedFetch(GET_ORDERS_URL);
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : Array.isArray(data?.orders) ? data.orders : [];
  } catch {
    return [];
  }
}

// addresses
async function fetchAddresses() {
  try {
    const res = await authedFetch(ADDRESSES_URL);
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}
async function addAddressApi(address) {
  console.log("Adding address payload:", address);
  const res = await authedFetch(ADDRESSES_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(address),
  });
  if (!res.ok) throw new Error((await res.text()) || `HTTP ${res.status}`);
  return res.json();
}
async function updateAddressApi(id, patch) {
  const res = await authedFetch(`${ADDRESSES_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patch),
  });
  if (!res.ok) throw new Error((await res.text()) || `HTTP ${res.status}`);
  return res.json();
}
async function deleteAddressApi(id) {
  const res = await authedFetch(`${ADDRESSES_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error((await res.text()) || `HTTP ${res.status}`);
  return res.json();
}

/* ---------------- Component ---------------- */
export default function Profile() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("overview");
  const [profile, setProfile] = useState(null);
  const [orders, setOrders] = useState([]);

  // addresses
  const [addresses, setAddresses] = useState([]);
  const [addrFormOpen, setAddrFormOpen] = useState(false);
  const [editingAddr, setEditingAddr] = useState(null);
  const [addrMsg, setAddrMsg] = useState(null);

  // profile form fields
  const [form, setForm] = useState({ name: "", email: "", phone: "", dob: "", gender: "" });

  // avatar states
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState("");

  // save banners
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState(null);

  // password tab
  const [pwd, setPwd] = useState({ current: "", next: "", confirm: "" });
  const [pwdSaving, setPwdSaving] = useState(false);
  const [pwdMsg, setPwdMsg] = useState(null);

  // bootstrap data
  useEffect(() => {
    if (!isLoggedIn()) {
      navigate("/login", { replace: true, state: { from: { pathname: "/profile" } } });
      return;
    }
    (async () => {
      setLoading(true);
      try {
        const [p, o, a] = await Promise.all([fetchProfile(), fetchOrders(), fetchAddresses()]);
        if (p) {
          setProfile(p);
          setForm({
            name: p.name || "",
            email: p.email || "",
            phone: p.phone || "",
            dob: p.dob ? new Date(p.dob).toISOString().slice(0, 10) : "",
            gender: p.gender || "Prefer not to say",
          });
          setAvatarPreview(p.avatarUrl || p.avatar || "");
        }
        setOrders(Array.isArray(o) ? o : []);
        setAddresses(Array.isArray(a) ? a : []);
      } catch (e) {
        console.error(e);
        navigate("/login", { replace: true });
      } finally {
        setLoading(false);
        window.scrollTo(0, 0);
      }
    })();
  }, [navigate]);

  const memberSince = useMemo(() => {
    if (!profile?.createdAt) return "";
    return new Date(profile.createdAt).toLocaleDateString();
  }, [profile]);

  const logout = () => {
    Cookies.remove("token");
    navigate("/login", { replace: true });
  };

  /* ----- avatar handlers ----- */
  const onPickAvatar = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setSaveMsg({ type: "err", text: "Only JPG, PNG or WEBP images are allowed." });
      setTimeout(() => setSaveMsg(null), 2500);
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setSaveMsg({ type: "err", text: "Max file size is 2MB." });
      setTimeout(() => setSaveMsg(null), 2500);
      return;
    }
    setAvatarFile(file);
    const url = URL.createObjectURL(file);
    setAvatarPreview(url);
  };

  const clearPickedAvatar = () => {
    setAvatarFile(null);
    setAvatarPreview(profile?.avatarUrl || profile?.avatar || "");
  };

  /* ----- save profile ----- */
  const handleSaveProfile = async (e) => {
    e?.preventDefault?.();
    setSaveMsg(null);
    setSaving(true);
    try {
      let res;
      if (avatarFile) {
        const fd = new FormData();
        fd.append("name", form.name?.trim() || "");
        fd.append("email", form.email?.trim() || "");
        fd.append("phone", form.phone?.trim() || "");
        if (form.dob) fd.append("dob", form.dob);
        fd.append("gender", form.gender || "");
        fd.append("avatar", avatarFile);

        res = await authedFetch(UPDATE_PROFILE_URL, { method: "PUT", body: fd });
      } else {
        const body = {
          name: form.name?.trim(),
          email: form.email?.trim(),
          phone: form.phone?.trim(),
          dob: form.dob || null,
          gender: form.gender || "",
        };
        res = await authedFetch(UPDATE_PROFILE_URL, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
      }

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || `HTTP ${res.status}`);
      }

      const updated = await res.json();
      const next = updated?.user || updated;
      setProfile(next);
      setAvatarPreview(next.avatarUrl || next.avatar || avatarPreview);
      setAvatarFile(null);
      setSaveMsg({ type: "ok", text: "Profile updated successfully." });
    } catch (err) {
      console.error("Profile update error:", err);
      setSaveMsg({ type: "err", text: err.message || "Failed to update profile." });
    } finally {
      setSaving(false);
      setTimeout(() => setSaveMsg(null), 3000);
    }
  };

  /* ----- change password ----- */
  const handleChangePassword = async (e) => {
    e?.preventDefault?.();
    setPwdMsg(null);
    if (!pwd.current || !pwd.next || !pwd.confirm) {
      setPwdMsg({ type: "err", text: "Please fill all password fields." });
      return;
    }
    if (pwd.next !== pwd.confirm) {
      setPwdMsg({ type: "err", text: "New password and confirm password do not match." });
      return;
    }
    setPwdSaving(true);
    try {
      const res = await authedFetch(CHANGE_PASSWORD_URL, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ current: pwd.current, next: pwd.next, confirm: pwd.confirm }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || `HTTP ${res.status}`);
      }
      setPwd({ current: "", next: "", confirm: "" });
      setPwdMsg({ type: "ok", text: "Password updated." });
    } catch (err) {
      console.error("Password change error:", err);
      setPwdMsg({ type: "err", text: err.message || "Failed to change password." });
    } finally {
      setPwdSaving(false);
      setTimeout(() => setPwdMsg(null), 3000);
    }
  };

  /* ----- Address CRUD handlers ----- */
  const openCreateAddr = () => {
    setEditingAddr(null);
    setAddrFormOpen(true);
  };
  const openEditAddr = (addr) => {
    setEditingAddr(addr);
    setAddrFormOpen(true);
  };
  const closeAddrForm = () => {
    setAddrFormOpen(false);
    setEditingAddr(null);
  };

  const handleSaveAddress = async (payload) => {
    try {
      if (editingAddr) {
        await updateAddressApi(editingAddr._id, payload);
        setAddrMsg({ type: "ok", text: "Address updated." });
      } else {
        await addAddressApi(payload);
        setAddrMsg({ type: "ok", text: "Address added." });
      }
      const next = await fetchAddresses();
      setAddresses(next);
      closeAddrForm();
    } catch (e) {
      console.error(e);
      setAddrMsg({ type: "err", text: e.message || "Failed to save address." });
    } finally {
      setTimeout(() => setAddrMsg(null), 3000);
    }
  };

  const handleDeleteAddress = async (id) => {
    if (!confirm("Delete this address?")) return;
    try {
      await deleteAddressApi(id);
      setAddrMsg({ type: "ok", text: "Address deleted." });
      const next = await fetchAddresses();
      setAddresses(next);
    } catch (e) {
      console.error(e);
      setAddrMsg({ type: "err", text: e.message || "Failed to delete address." });
    } finally {
      setTimeout(() => setAddrMsg(null), 3000);
    }
  };

  const handleMakeDefault = async (addr) => {
    try {
      await updateAddressApi(addr._id, { isDefault: true });
      const next = await fetchAddresses();
      setAddresses(next);
      setAddrMsg({ type: "ok", text: "Default address updated." });
    } catch (e) {
      setAddrMsg({ type: "err", text: e.message || "Failed to set default." });
    } finally {
      setTimeout(() => setAddrMsg(null), 3000);
    }
  };

  /* ----- Razorpay retry: Orders API + Checkout ----- */

  const ensureRazorpay = () =>
    new Promise((resolve, reject) => {
      if (window.Razorpay) return resolve(true);
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => reject(new Error("Failed to load Razorpay"));
      document.body.appendChild(script);
    });

  const handleRetryPayment = async (ord) => {
    try {
      await ensureRazorpay();

      const res = await authedFetch(`${API_BASE}/payments/retry`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId: ord._id || ord.id }),
      });

      const data = await res.json();

      if (!res.ok || !data?.razorpayOrder?.id || !data?.key) {
        alert(data?.message || "Payment initialization failed. Please try again.");
        return;
      }

      const options = {
        key: data.key,
        amount: data.razorpayOrder.amount,
        currency: data.razorpayOrder.currency,
        name: "Hitam Astro",
        description: `Payment for Order ${ord._id || ord.id}`,
        order_id: data.razorpayOrder.id,
        handler: async function (response) {
          try {
            const vres = await authedFetch(`${API_BASE}/payments/verify`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                orderId: ord._id || ord.id,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });
            const vdata = await vres.json();
            if (!vres.ok) throw new Error(vdata?.message || "Verification failed");
            const fresh = await fetchOrders();
            setOrders(Array.isArray(fresh) ? fresh : []);
            alert("Payment successful!");
          } catch (e) {
            console.error(e);
            alert(e.message || "Payment verification failed");
          }
        },
        modal: { ondismiss: function () {} },
        prefill: {
          name: profile?.name || "",
          email: profile?.email || "",
          contact: profile?.phone || "",
        },
        theme: { color: "#10b981" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error(err);
      alert(err.message || "Failed to create retry payment");
    }
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/3" />
          <div className="h-40 bg-gray-200 rounded" />
        </div>
      </div>
    );
  }

  if (!profile) return null;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4">
        {/* Header */}
        <div className="bg-white border rounded-xl shadow-sm p-6 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="relative">
            <img
              src={
                avatarPreview ||
                profile.avatarUrl ||
                profile.avatar ||
                "https://via.placeholder.com/80?text=Avatar"
              }
              alt={profile.name}
              className="w-20 h-20 rounded-full ring-4 ring-emerald-50 object-cover"
            />
            <label
              htmlFor="avatar-input"
              className="absolute -bottom-2 -right-2 cursor-pointer bg-emerald-600 hover:bg-emerald-700 text-white text-xs px-2 py-1 rounded"
              title="Change photo"
            >
              Change
            </label>
            <input
              id="avatar-input"
              type="file"
              accept="image/png, image/jpeg, image/webp"
              className="hidden"
              onChange={onPickAvatar}
            />
            {avatarFile && (
              <button
                type="button"
                onClick={clearPickedAvatar}
                className="absolute -top-2 -right-2 bg-white border text-gray-700 text-xs px-2 py-1 rounded"
                title="Discard selected photo"
              >
                ×
              </button>
            )}
          </div>

          <div className="flex-1">
            <h1 className="text-2xl font-semibold text-gray-800">{profile.name}</h1>
            <p className="text-gray-600 text-sm">
              {profile.email} · Member since {memberSince}
            </p>
          </div>

          <button
            onClick={logout}
            className="self-start sm:self-auto bg-red-500 hover:bg-red-600 text-white text-sm px-4 py-2 rounded-md"
          >
            Logout
          </button>
        </div>

        {/* Tabs */}
        <div className="mt-6 bg-white border rounded-xl shadow-sm">
          <div className="border-b px-4">
            <nav className="flex flex-wrap gap-2">
              {[
                ["overview", "Overview"],
                ["orders", "Orders"],
                ["addresses", "Addresses"],
                ["security", "Security"],
              ].map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setTab(key)}
                  className={`px-4 py-3 text-sm border-b-2 -mb-px ${
                    tab === key
                      ? "border-emerald-500 text-emerald-700"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  {label}
                </button>
              ))}
            </nav>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Overview */}
            {tab === "overview" && (
              <form onSubmit={handleSaveProfile} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {saveMsg && <Banner type={saveMsg.type}>{saveMsg.text}</Banner>}

                <Field label="Full Name">
                  <input
                    className="w-full border rounded-md px-3 py-2"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </Field>
                <Field label="Email">
                  <input
                    type="email"
                    className="w-full border rounded-md px-3 py-2"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </Field> 
                <Field label="Phone">
                  <input
                    className="w-full border rounded-md px-3 py-2"
                    value={form.phone}
                    onChange={(e) => {
                      // Allow only digits, up to 10 chars
                      const val = e.target.value.replace(/\D/g, "").slice(0, 10);
                      setForm({ ...form, phone: val });
                    }}
                    maxLength={10}
                    inputMode="numeric"
                    pattern="\d{10}"
                    title="Enter a valid 10-digit mobile number"
                  />
                </Field>

                <Field label="Date of Birth">
                  <input
                    type="date"
                    className="w-full border rounded-md px-3 py-2"
                    value={form.dob}
                    onChange={(e) => setForm({ ...form, dob: e.target.value })}
                  />
                </Field>
                <Field label="Gender">
                  <select
                    className="w-full border rounded-md px-3 py-2"
                    value={form.gender}
                    onChange={(e) => setForm({ ...form, gender: e.target.value })}
                  >
                    <option>Male</option>
                    <option>Female</option>
                    <option>Non-binary</option>
                    <option>Prefer not to say</option>
                  </select>
                </Field>

                <div className="md:col-span-2 flex items-center gap-3">
                  <button
                    type="submit"
                    disabled={saving}
                    className={`px-5 py-2 rounded text-white ${
                      saving ? "bg-emerald-300 cursor-not-allowed" : "bg-emerald-600 hover:bg-emerald-700"
                    }`}
                  >
                    {saving ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </form>
            )}

            {/* Orders */}
            {tab === "orders" && (
              <div className="space-y-4">
                {!Array.isArray(orders) || orders.length === 0 ? (
                  <p className="text-gray-600">No orders yet.</p>
                ) : (
                  orders.map((ord) => {
                    const created = ord.createdAt || ord.date;
                    const statusRaw = ord.orderStatus || ord.status || "Processing";
                    const status = String(statusRaw);
                    const total =
                      typeof ord.totalAmount === "number"
                        ? ord.totalAmount
                        : typeof ord.total === "number"
                        ? ord.total
                        : null;

                    const isPendingPayment = /pending/i.test(status);

                    return (
                      <div key={ord._id || ord.id} className="border rounded-lg p-4 bg-emerald-50/30">
                        <div className="flex flex-wrap gap-3 items-center justify-between">
                          <div>
                            <div className="font-semibold text-gray-800">Order #{ord._id || ord.id}</div>
                            <div className="text-sm text-gray-600">
                              {created ? new Date(created).toLocaleString() : "-"} ·{" "}
                              <span
                                className={`px-2 py-0.5 rounded text-xs ${
                                  /delivered/i.test(status)
                                    ? "bg-emerald-100 text-emerald-700"
                                    : /shipped|processing/i.test(status)
                                    ? "bg-blue-100 text-blue-700"
                                    : /pending/i.test(status)
                                    ? "bg-yellow-100 text-yellow-700"
                                    : "bg-gray-100 text-gray-700"
                                }`}
                              >
                                {status}
                              </span>
                            </div>
                          </div>
                          <div className="text-gray-800 font-semibold">
                            {total != null ? `₹${Number(total).toFixed(2)}` : "-"}
                          </div>
                        </div>

                        {/* Items */}
                        <div className="mt-3 text-sm text-gray-700">
                          {Array.isArray(ord.items) &&
                            ord.items.map((it, idx) => {
                              const qty = it.qty ?? it.quantity ?? 1;
                              const line = typeof it.price === "number" ? qty * it.price : null;
                              return (
                                <div key={it._id || it.id || idx} className="flex justify-between">
                                  <span>{(it.title || it.name || "Item")} × {qty}</span>
                                  <span>{line != null ? `₹${line.toFixed(2)}` : "-"}</span>
                                </div>
                              );
                            })}
                        </div>

                        {/* Retry payment button for Pending */}
                        {isPendingPayment && (
                          <div className="mt-3">
                            <button
                              onClick={() => handleRetryPayment(ord)}
                              className="px-4 py-2 rounded bg-emerald-600 text-white hover:bg-emerald-700"
                            >
                              Pay Now
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
                <Link to='/orders' className="text-green-600 hover:underline">All orders</Link>
              </div>
            )}

            {/* Addresses */}
            {tab === "addresses" && (
              <div className="space-y-4">
                {addrMsg && <Banner type={addrMsg.type}>{addrMsg.text}</Banner>}

                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-800">Saved Addresses</h3>
                  <button
                    className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm px-3 py-2 rounded"
                    onClick={openCreateAddr}
                  >
                    + Add Address
                  </button>
                </div>

                {addresses.length === 0 && <p className="text-gray-600">No addresses added yet.</p>}

                {/* list */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {addresses.map((addr) => (
                    <div key={addr._id} className="border rounded-lg p-4 bg-white">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="font-semibold text-gray-800">
                            {addr.name}{" "}
                            {addr.isDefault && (
                              <span className="ml-2 text-xs px-2 py-0.5 rounded bg-emerald-100 text-emerald-700">
                                Default
                              </span>
                            )}
                          </div>
                          <div className="mt-2 text-sm text-gray-700 space-y-1">
                            <div>{addr.street}</div>
                            {addr.apartment ? <div>{addr.apartment}</div> : null}
                            <div>
                              {addr.city}
                              {addr.landmark ? `, ${addr.landmark}` : ""}
                              {addr.state ? `, ${addr.state}` : ""}
                              {addr.country ? `, ${addr.country}` : ""}{" "}
                              {addr.postalCode || ""}
                            </div>
                            <div>Phone: {addr.phone}</div>
                            {addr.email ? <div>Email: {addr.email}</div> : null}
                          </div>
                        </div>

                        <div className="flex flex-col gap-2">
                          {!addr.isDefault && (
                            <button
                              onClick={() => handleMakeDefault(addr)}
                              className="text-xs px-2 py-1 rounded border border-emerald-500 text-emerald-700 hover:bg-emerald-50"
                            >
                              Make Default
                            </button>
                          )}
                          <button
                            onClick={() => openEditAddr(addr)}
                            className="text-xs px-2 py-1 rounded border text-gray-700 hover:bg-gray-50"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteAddress(addr._id)}
                            className="text-xs px-2 py-1 rounded border border-red-500 text-red-600 hover:bg-red-50"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* create / edit form drawer */}
                {addrFormOpen && (
                  <AddressForm
                    onClose={closeAddrForm}
                    onSave={handleSaveAddress}
                    initial={editingAddr}
                  />
                )}
              </div>
            )}

            {/* Security */}
            {tab === "security" && (
              <form onSubmit={handleChangePassword} className="max-w-md space-y-4">
                {pwdMsg && <Banner type={pwdMsg.type}>{pwdMsg.text}</Banner>}

                <Field label="Current Password">
                  <input
                    type="password"
                    className="w-full border rounded-md px-3 py-2"
                    value={pwd.current}
                    onChange={(e) => setPwd({ ...pwd, current: e.target.value })}
                  />
                </Field>
                <Field label="New Password">
                  <input
                    type="password"
                    className="w-full border rounded-md px-3 py-2"
                    value={pwd.next}
                    onChange={(e) => setPwd({ ...pwd, next: e.target.value })}
                  />
                </Field>
                <Field label="Confirm New Password">
                  <input
                    type="password"
                    className="w-full border rounded-md px-3 py-2"
                    value={pwd.confirm}
                    onChange={(e) => setPwd({ ...pwd, confirm: e.target.value })}
                  />
                </Field>

                <div className="flex items-center gap-3">
                  <button
                    type="submit"
                    disabled={pwdSaving}
                    className={`px-5 py-2 rounded text-white ${
                      pwdSaving ? "bg-emerald-300 cursor-not-allowed" : "bg-emerald-600 hover:bg-emerald-700"
                    }`}
                  >
                    {pwdSaving ? "Updating..." : "Change Password"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 text-sm text-gray-600">
          Need help? Contact support at{" "}
          <a href="mailto:support@hitamastro.com" className="text-emerald-700 underline">
            support@hitamastro.com
          </a>
        </div>
      </div>
    </div>
  );
}

/* ---------------- UI helpers ---------------- */
function Field({ label, children }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-gray-700">{label}</span>
      <div className="mt-1">{children}</div>
    </label>
  );
}
function Banner({ type = "ok", children }) {
  return (
    <div
      className={`md:col-span-2 text-sm px-3 py-2 rounded ${
        type === "ok" ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"
      }`}
    >
      {children}
    </div>
  );
}

/* --------------- AddressForm (inline drawer) --------------- */
function AddressForm({ initial, onSave, onClose }) {
  const [f, setF] = useState({
    name: initial?.name || "",
    street: initial?.street || "",
    landmark: initial?.landmark || "",
    city: initial?.city || "",
    state: initial?.state || "",
    country: initial?.country || "India",
    postalCode: initial?.postalCode || "",
    phone: initial?.phone || "",
    email: initial?.email || "",
    isDefault: !!initial?.isDefault,
  });
  const [saving, setSaving] = useState(false);
  const [triedSubmit, setTriedSubmit] = useState(false);

  const onChange = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const onToggle = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.checked }));

  // --- simple validators ---
  const isNonEmpty = (v) => v?.trim().length > 0;
  const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((v || "").trim());
  const isPhone10 = (v) => /^\d{10}$/.test(((v || "").match(/\d/g) || []).join(""));

  // Required fields: Name, Street, City, Phone, Email
  const canSave =
    isNonEmpty(f.name) &&
    isNonEmpty(f.street) &&
    isNonEmpty(f.city) &&
    isPhone10(f.phone) &&
    isEmail(f.email);

  const submit = async (e) => {
    e.preventDefault();
    setTriedSubmit(true);
    if (!canSave) return;

    setSaving(true);
    try {
      const payload = {
        name: f.name.trim(),
        street: f.street.trim(),
        landmark: f.landmark.trim(),
        city: f.city.trim(),
        state: f.state.trim(),
        country: f.country.trim(),
        postalCode: f.postalCode.trim(),
        phone: (f.phone.match(/\d/g) || []).join("").slice(0, 10),
        email: f.email.trim(),
        isDefault: !!f.isDefault,
      };
      await onSave(payload);
    } finally {
      setSaving(false);
    }
  };

  // inline error helper (only after first submit attempt)
  const err = (ok) => (!triedSubmit || ok ? "" : "border-red-500 focus:ring-red-500");

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-lg rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-semibold text-gray-800">
            {initial ? "Edit Address" : "Add Address"}
          </h4>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">×</button>
        </div>

        <form onSubmit={submit} className="grid grid-cols-1 gap-4">
          <FormRow
            label="Name"
            value={f.name}
            onChange={onChange("name")}
            required
            inputProps={{ className: `mt-1 w-full border rounded-md px-3 py-2 ${err(isNonEmpty(f.name))}` }}
          />
          <FormRow
            label="Street / Address"
            value={f.street}
            onChange={onChange("street")}
            required
            inputProps={{ className: `mt-1 w-full border rounded-md px-3 py-2 ${err(isNonEmpty(f.street))}` }}
          />
          <FormRow label="Landmark" value={f.apartment} onChange={onChange("landmark")} />
          <div className="grid grid-cols-2 gap-3">
            <FormRow
              label="City"
              value={f.city}
              onChange={onChange("city")}
              required
              inputProps={{ className: `mt-1 w-full border rounded-md px-3 py-2 ${err(isNonEmpty(f.city))}` }}
            />
            <FormRow label="State" value={f.state} onChange={onChange("state")} />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <FormRow label="Country" value={f.country} onChange={onChange("country")} />
            <FormRow label="Postal Code" value={f.postalCode} onChange={onChange("postalCode")} />
            <FormRow
              label="Phone"
              value={f.phone}
              onChange={(e) => {
                const digits = (e.target.value.match(/\d/g) || []).join("").slice(0, 10);
                setF((s) => ({ ...s, phone: digits }));
              }}
              required
              inputProps={{
                maxLength: 10,
                inputMode: "numeric",
                pattern: "\\d{10}",
                title: "Enter a valid 10-digit mobile number",
                className: `mt-1 w-full border rounded-md px-3 py-2 ${err(isPhone10(f.phone))}`,
              }}
            />
          </div>
          <FormRow
            label="Email"
            value={f.email}
            onChange={onChange("email")}
            required
            type="email"
            inputProps={{
              className: `mt-1 w-full border rounded-md px-3 py-2 ${err(isEmail(f.email))}`,
            }}
          />

          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={f.isDefault} onChange={onToggle("isDefault")} />
            Set as default
          </label>

          <div className="mt-2 flex items-center justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded border">
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || !canSave}
              title={!canSave ? "Fill all required fields correctly to save" : undefined}
              className={`px-5 py-2 rounded text-white ${
                saving || !canSave
                  ? "bg-emerald-300 cursor-not-allowed"
                  : "bg-emerald-600 hover:bg-emerald-700"
              }`}
            >
              {saving ? "Saving..." : initial ? "Save Changes" : "Add Address"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* Reusable input row with required support */
function FormRow({ label, value, onChange, required=false, type="text", inputProps={} }) {
  return (
    <label className="block text-sm">
      <span className="text-gray-700">
        {label}{required ? <span className="text-red-500"> *</span> : null}
      </span>
      <input
        className="mt-1 w-full border rounded-md px-3 py-2"
        value={value}
        onChange={onChange}
        type={type}
        required={required}
        {...inputProps}
      />
    </label>
  );
}
