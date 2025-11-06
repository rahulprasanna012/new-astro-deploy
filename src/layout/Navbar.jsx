import React, { useState } from "react";
import logo from "../assets/logoicon.png.png";
import {
  Search,
  Heart,
  ShoppingCart,
  User,
  Menu,
  X,
  Sparkles,
  Star,
  Flame,
  Package,
  HandCoins,
} from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const PrimaryLink = ({ children, active = false }) => (
    <span
      className={`px-3 py-2 text-sm font-medium transition-colors hover:text-emerald-700 cursor-pointer ${
        active ? "text-emerald-700" : "text-gray-700"
      }`}
    >
      {children}
    </span>
  );

  const CategoryLink = ({ icon: Icon, label }) => (
    <span className="group inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-white/90 transition hover:bg-white/10 hover:text-white cursor-pointer">
      <Icon className="h-4 w-4 opacity-90 group-hover:opacity-100" aria-hidden />
      <span>{label}</span>
    </span>
  );

  return (
    <header className="w-full border-b border-gray-100">
      {/* Top Bar */}
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-3 py-3 md:gap-6 md:px-6">
        {/* Mobile Menu Button */}
        <button
          className="inline-flex items-center rounded-xl p-2 text-gray-700 hover:bg-gray-100 md:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        {/* Logo */}
        <div className="flex items-center gap-2 whitespace-nowrap cursor-pointer">
          <img
            src={logo}
            alt="Hitam Astro Logo"
            className=" object-contain"
          />
        </div>

        {/* Search (Desktop) */}
        <div className="relative hidden flex-1 items-center md:flex">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search"
            className="w-full rounded-2xl border border-gray-200 bg-white px-9 py-2 text-sm outline-none ring-emerald-600/20 placeholder:text-gray-400 focus:ring-2"
            aria-label="Search"
          />
        </div>

        {/* Primary Nav */}
        <nav className="ml-auto hidden items-center md:flex">
          <PrimaryLink active>Home</PrimaryLink>
          <PrimaryLink>Learn</PrimaryLink>
          <PrimaryLink>Services</PrimaryLink>
          <PrimaryLink>Help</PrimaryLink>
          <PrimaryLink>Blog</PrimaryLink>
        </nav>

        {/* Actions */}
        <div className="ml-1 flex items-center gap-2 md:gap-3">
          <button
            className="rounded-xl p-2 text-gray-700 hover:bg-gray-100"
            aria-label="Wishlist"
          >
            <Heart className="h-5 w-5" />
          </button>
          <button
            className="rounded-xl p-2 text-gray-700 hover:bg-gray-100"
            aria-label="Cart"
          >
            <ShoppingCart className="h-5 w-5" />
          </button>
          <button
            className="rounded-xl p-2 text-gray-700 hover:bg-gray-100"
            aria-label="Account"
          >
            <User className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Bottom Category Bar */}
      <div className="w-full bg-green-500">
        <div className="mx-auto flex max-w-7xl items-center gap-1 ml-[30%] overflow-x-auto px-3 py-2 md:gap-3 md:px-6">
          {/* Mobile Search */}
          <div className="relative mr-1 w-full shrink md:hidden">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-900/60" />
            <input
              type="text"
              placeholder="Search"
              className="w-full rounded-xl border-0 bg-white/90 px-9 py-2 text-sm text-emerald-950 placeholder:text-emerald-900/60 focus:bg-white focus:outline-none"
              aria-label="Search"
            />
          </div>

          {/* Category Nav */}
          <nav className="flex w-full items-center gap-1 md:gap-2">
            <CategoryLink icon={Sparkles} label="Consultation" />
            <span className="hidden h-6 w-px bg-white md:block" />
            <CategoryLink icon={Star} label="Yantras" />
            <span className="hidden h-6 w-px bg-white md:block" />
            <CategoryLink icon={Flame} label="Homas" />
            <span className="hidden h-6 w-px bg-white md:block" />
            <CategoryLink icon={Package} label="Products" />
            <span className="hidden h-6 w-px bg-white md:block" />
            <CategoryLink icon={HandCoins} label="Ko Dhanam" />
          </nav>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="border-t border-gray-100 md:hidden">
          <div className="mx-auto max-w-7xl px-3 py-3">
            <nav className="grid gap-1">
              {["Home", "Learn", "Services", "Help", "Blog"].map((label, i) => (
                <span
                  key={label}
                  className={`rounded-xl px-3 py-2 text-sm cursor-pointer ${
                    i === 0
                      ? "bg-emerald-50 text-emerald-700"
                      : "hover:bg-gray-50"
                  }`}
                >
                  {label}
                </span>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
