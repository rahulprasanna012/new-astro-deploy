// src/components/OrderTimeline.jsx (treat Returned like a terminal red state)
import React, { useMemo } from "react";
import { Check, Truck, Package, Clock, MapPin, XCircle, RotateCcw } from "lucide-react";

export default function Timeline({ current = "Processing" }) {
  const steps = useMemo(
    () => [
      { key: "placed", label: "Placed", icon: Clock },
      { key: "processing", label: "Processing", icon: Package },
      { key: "shipped", label: "Shipped", icon: Truck },
      { key: "out-for-delivery", label: "Out for Delivery", icon: MapPin },
      { key: "delivered", label: "Delivered", icon: Check },
    ],
    []
  );

  const raw = String(current || "").toLowerCase();
  const isCanceled = /cancel/.test(raw);
  const isReturned = /return/.test(raw);

  const idxByStatus = () => {
    if (isCanceled || isReturned) {
      if (/out\s*for\s*delivery/.test(raw)) return 3;
      if (/ship/.test(raw)) return 2;
      if (/process/.test(raw)) return 1;
      if (/placed|pending|confirm/.test(raw)) return 0;
      return 1;
    }
    if (/delivered/.test(raw)) return 4;
    if (/out\s*for\s*delivery/.test(raw)) return 3;
    if (/ship/.test(raw)) return 2;
    if (/process/.test(raw)) return 1;
    if (/placed|pending|confirm/.test(raw)) return 0;
    return 1;
  };

  const currentIndex = idxByStatus();
  const pct = currentIndex <= 0 ? 0 : (currentIndex / (steps.length - 1)) * 100;
  const barPercent = Math.max(0, Math.min(100, pct));

  const terminalRed = isCanceled || isReturned;

  return (
    <div className="w-full py-4">
      <div className="relative mx-6">
        <div className="absolute left-0 right-0 top-5 h-1 bg-gray-200 rounded-full overflow-hidden" />
        <div
          className={`absolute left-0 top-5 h-1 rounded-full transition-all duration-700 ${
            terminalRed ? "bg-red-500" : "bg-emerald-500"
          }`}
          style={{ width: `calc(${barPercent}% )` }}
        />
        <div className="relative z-10 grid grid-cols-5 gap-2">
          {steps.map((s, i) => {
            const reached = i < currentIndex;
            const isCurrent = i === currentIndex && !terminalRed;
            const atTerminalRed = i === currentIndex && terminalRed;

            const state = atTerminalRed
              ? "terminal"
              : reached
              ? "done"
              : isCurrent
              ? "current"
              : "upcoming";

            const Icon = atTerminalRed
              ? isReturned
                ? RotateCcw
                : XCircle
              : s.icon ?? (() => <span>{i + 1}</span>);

            const ring =
              state === "done"
                ? "bg-emerald-600 text-white"
                : state === "current"
                ? "bg-white text-emerald-700 ring-2 ring-emerald-500"
                : state === "terminal"
                ? "bg-white text-red-600 ring-2 ring-red-500"
                : "bg-white text-gray-400 ring-1 ring-gray-300";

            return (
              <div key={s.key} className="flex flex-col items-center text-center min-w-0">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center shadow-sm ${ring}`}>
                  {state === "done" ? <Check size={18} /> : <Icon size={18} />}
                </div>
                <div
                  className={`mt-2 text-[11px] sm:text-xs font-medium truncate ${
                    state === "done" || state === "current"
                      ? "text-emerald-700"
                      : state === "terminal"
                      ? "text-red-600"
                      : "text-gray-500"
                  }`}
                  title={s.label}
                >
                  {s.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {terminalRed && (
        <div className="mt-3 flex items-center gap-2 text-sm mx-6 text-red-600">
          {isReturned ? <RotateCcw size={16} /> : <XCircle size={16} />}
          <span>Order was {isReturned ? "returned" : "canceled"}</span>
        </div>
      )}
    </div>
  );
}
