// src/pages/Orders.jsx (replace Timeline import & usage)
import React, { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import { isLoggedIn } from "../../utils/auth";
import OrderTimeline from "../../components/Timeline.jsx";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:9000/api";
const GET_ORDERS_URL = `${API_BASE}/orders`;
const GET_INVOICE_URL = (id) => `${API_BASE}/orders/${id}/invoice`;

const authHeaders = () => {
  const token = Cookies.get("token");
  return token
    ? { Authorization: `Bearer ${token}`, Accept: "application/json" }
    : { Accept: "application/json" };
};
const authedFetch = (url, opts = {}) =>
  fetch(url, {
    credentials: "include",
    headers: { ...authHeaders(), ...(opts.headers || {}) },
    ...opts,
  });

export default function Orders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    if (!isLoggedIn()) {
      navigate("/login", { replace: true, state: { from: { pathname: "/orders" } } });
      return;
    }
    (async () => {
      try {
        const res = await authedFetch(GET_ORDERS_URL, { cache: "no-store" });
        if (!res.ok) throw new Error("Failed to fetch orders");
        const data = await res.json();
        setOrders(Array.isArray(data) ? data : data.orders || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, [navigate]);

  const toggleExpand = (id) => setExpanded((x) => (x === id ? null : id));

  const downloadInvoice = async (orderId) => {
    try {
      const res = await authedFetch(GET_INVOICE_URL(orderId));
      if (!res.ok) throw new Error("Failed to download invoice");
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `invoice-${orderId}.pdf`;
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (e) {
      alert("Error downloading invoice");
      console.error(e);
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

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4">
        <h1 className="text-2xl font-semibold text-gray-800 mb-6">Your Orders</h1>

        {orders.length === 0 ? (
          <p className="text-gray-600">No orders yet.</p>
        ) : (
          <div className="space-y-4">
            {orders.map((ord) => {
              const status = ord.orderStatus || ord.status || "Processing";
              const total = ord.totalAmount ?? ord.total ?? ord.price ?? 0;
              const created = ord.createdAt || ord.date;
              const id = ord._id || ord.id;

              return (
                <div key={id} className="bg-white border rounded-xl shadow-sm p-5 hover:shadow-md transition">
                  {/* Header */}
                  <div className="flex items-center justify-between flex-wrap gap-3">
                    <div>
                      <h3 className="font-semibold text-gray-800">Order #{id}</h3>
                      <p className="text-sm text-gray-600">
                        {created ? new Date(created).toLocaleString() : "-"}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-xs px-2 py-1 rounded ${
                          /Delivered/i.test(status)
                            ? "bg-emerald-100 text-emerald-700"
                            : /Shipped|Out\s?for\s?Delivery/i.test(status)
                            ? "bg-blue-100 text-blue-700"
                            : /Cancel/i.test(status)
                            ? "bg-red-100 text-red-700"
                            : /Pending|Placed/i.test(status)
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {status}
                      </span>
                      <span className="font-semibold text-gray-800">
                        ₹{Number(total).toFixed(2)}
                      </span>
                      <button
                        onClick={() => toggleExpand(id)}
                        className="text-emerald-600 text-sm underline"
                      >
                        {expanded === id ? "Hide Details" : "View Details"}
                      </button>
                    </div>
                  </div>

                  {/* Expanded */}
                  {expanded === id && (
                    <div className="mt-4 border-t pt-4 space-y-4">
                      {/* Items */}
                      <div>
                        <h4 className="font-medium text-gray-700 mb-2">Items</h4>
                        <div className="space-y-2 text-sm text-gray-700">
                          {ord.items?.map((it, idx) => {
                            const qty = it.qty ?? it.quantity ?? 1;
                            const line = typeof it.price === "number" ? qty * it.price : null;
                            return (
                              <div key={it._id || it.id || idx} className="flex justify-between border-b pb-1">
                                <span>
                                  {(it.title || it.name || "Item")} × {qty}
                                </span>
                                <span>{line != null ? `₹${line.toFixed(2)}` : "₹0.00"}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Timeline */}
                      <div>
                        <h4 className="font-medium text-gray-700 mb-2">Order Progress</h4>
                        <OrderTimeline current={status} />
                      </div>

                      {/* Actions */}
                      <div className="flex justify-end">
                        <button
                          onClick={() => downloadInvoice(id)}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm px-4 py-2 rounded"
                        >
                          Download Invoice
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
