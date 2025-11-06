import React, { useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";

import brandText from "../../assets/logo_text.png";
import { isLoggedIn } from "../../utils/auth";

// Optional: connect to your context for counts
// import { useShop } from "../../context/ShopContext";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // const { countInCart, countInWishlist } = useShop() || {};
  const countInCart = 0;
  const countInWishlist = 0;

  const navLinkClass =
    "text-gray-700 hover:text-green-600 font-medium block px-3 py-2 rounded-md";
  const activeClass = "text-green-600";

  const goAuthOr = (path) => {
    if (!isLoggedIn()) return navigate("/login", { state: { from: location } });
    navigate(path);
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      {/* Top bar */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Left: Brand */}
          <div className="flex items-center gap-2">
           
            <Link to="/" className="hidden sm:block">
              <img
                src={brandText}
                alt="Hitam Astro Text"
                className="h-10 object-contain"
                style={{ maxWidth: 200 }}
              />
            </Link>
          </div>

          {/* Center: Search (desktop) */}
          <div className="hidden md:block flex-1 max-w-md mx-6">
            <div className="relative">
              <input
                type="text"
                placeholder="Search"
                className="w-full px-4 py-2 pl-10 pr-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
              </div>
            </div>
          </div>

          {/* Right: Desktop nav + icons */}
          <div className="hidden lg:flex items-center gap-6">
            <NavLink to="/" className={({ isActive }) => `${navLinkClass} ${isActive ? activeClass : ""}`}>
              HOME
            </NavLink>
            <NavLink to="/aboutus" className={({ isActive }) => `${navLinkClass} ${isActive ? activeClass : ""}`}>
              ABOUT US
            </NavLink>
            <NavLink to="/help" className={({ isActive }) => `${navLinkClass} ${isActive ? activeClass : ""}`}>
              HELP
            </NavLink>
            <NavLink to="/blogs" className={({ isActive }) => `${navLinkClass} ${isActive ? activeClass : ""}`}>
              BLOG
            </NavLink>

            {/* Icons: gate to login if not authenticated */}
            <div className="flex items-center gap-4">
              <button onClick={() => goAuthOr("/wishlist")} className="relative p-2 text-gray-600 hover:text-green-600 cursor-pointer">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                </svg>
                {countInWishlist > 0 && (
                  <span className="absolute -top-1 -right-1 text-[10px] bg-red-500 text-white rounded-full px-1">
                    {countInWishlist}
                  </span>
                )}
              </button>

              <button onClick={() => goAuthOr("/cart")} className="relative p-2 text-gray-600 hover:text-green-600 cursor-pointer">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.293 2.293A1 1 0 004 16h12M7 13v6a2 2 0 002 2h6a2 2 0 002-2v-6"/>
                </svg>
                {countInCart > 0 && (
                  <span className="absolute -top-1 -right-1 text-[10px] bg-green-600 text-white rounded-full px-1">
                    {countInCart}
                  </span>
                )}
              </button>

              <Link to="/profile" className="p-2 text-gray-600 hover:text-green-600">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                </svg>
              </Link>
            </div>
          </div>

          {/* Right: Mobile controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button onClick={() => setShowSearch((s) => !s)} className="p-2 text-gray-600 hover:text-green-600" aria-label="Toggle search">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
            </button>
            <button onClick={() => setOpen((o) => !o)} className="p-2 text-gray-700 hover:text-green-600" aria-label="Toggle menu" aria-expanded={open}>
              {open ? (
                <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile search */}
      {showSearch && (
        <div className="md:hidden bg-white border-t">
          <div className="max-w-7xl mx-auto px-4 py-3">
            <div className="relative">
              <input
                type="text"
                placeholder="Search"
                className="w-full px-4 py-2 pl-10 pr-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Secondary (green) bar — desktop */}
      <div className="hidden md:block bg-green-600">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-center space-x-8 h-12 text-white">
            <Link to="/services/consultant" className="hover:text-green-200 flex items-center gap-2 font-medium">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              <span>Consultation</span>
            </Link>
            <Link to="/services/yantras" className="hover:text-green-200 flex items-center gap-2 font-medium">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" clipRule="evenodd"
                      d="M3 4a1 1 0 011-1h4a1 1 0 010 2H6.414l2.293 2.293a1 1 0 01-1.414 1.414L5 6.414V8a1 1 0 01-2 0V4zm9 1a1 1 0 010-2h4a1 1 0 011 1v4a1 1 0 01-2 0V6.414l-2.293 2.293a1 1 0 11-1.414-1.414L13.586 5H12zm-9 7a1 1 0 012 0v1.586l2.293-2.293a1 1 0 111.414 1.414L6.414 15H8a1 1 0 010 2H4a1 1 0 01-1-1v-4zm13-1a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 010-2h1.586l-2.293-2.293a1 1 0 111.414-1.414L15.586 13H14a1 1 0 01-1-1z" />
              </svg>
              <span>Yantras</span>
            </Link>
            <Link to="/services" className="hover:text-green-200 flex items-center gap-2 font-medium">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" clipRule="evenodd"
                      d="M3 5a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2h-2.22l.123.489A2 2 0 0111.85 18H8.15a2 2 0 01-1.051-1.511L7.22 15H5a2 2 0 01-1-1V5zm5.14 3a1 1 0 00-1.098.76l-.5 2.5a1 1 0 001.121 1.229l3.757-.313a1 1 0 00.98-.814l.313-1.565A1 1 0 0011.743 8H8.14z" />
              </svg>
              <span>Services</span>
            </Link>
            <Link to="/products" className="hover:text-green-200 flex items-center gap-2 font-medium">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
              </svg>
              <span>Products</span>
            </Link>
            <Link to="/ko-dhanam" className="hover:text-green-200 flex items-center gap-2 font-medium">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
                <path fillRule="evenodd" clipRule="evenodd"
                      d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" />
              </svg>
              <span>Ko Dhanam</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile drawer (primary + secondary links) */}
      {open && (
        <div className="lg:hidden border-t bg-white">
          <div className="max-w-7xl mx-auto px-4 py-3">
            <div className="flex flex-col gap-1">
              <NavLink to="/" onClick={() => setOpen(false)} className={({ isActive }) => `${navLinkClass} ${isActive ? activeClass : ""}`}>HOME</NavLink>
              <NavLink to="/aboutus" onClick={() => setOpen(false)} className={({ isActive }) => `${navLinkClass} ${isActive ? activeClass : ""}`}>ABOUT US</NavLink>
              <NavLink to="/help" onClick={() => setOpen(false)} className={({ isActive }) => `${navLinkClass} ${isActive ? activeClass : ""}`}>HELP</NavLink>
              <NavLink to="/blogs" onClick={() => setOpen(false)} className={({ isActive }) => `${navLinkClass} ${isActive ? activeClass : ""}`}>BLOG</NavLink>

              <div className="mt-2 border-t pt-2">
                <NavLink to="/services/consultant" onClick={() => setOpen(false)} className={({ isActive }) => `${navLinkClass} ${isActive ? activeClass : ""}`}>Consultation</NavLink>
                <NavLink to="/services/yantras" onClick={() => setOpen(false)} className={({ isActive }) => `${navLinkClass} ${isActive ? activeClass : ""}`}>Yantras</NavLink>
                <NavLink to="/services" onClick={() => setOpen(false)} className={({ isActive }) => `${navLinkClass} ${isActive ? activeClass : ""}`}>Services</NavLink>
                <NavLink to="/products" onClick={() => setOpen(false)} className={({ isActive }) => `${navLinkClass} ${isActive ? activeClass : ""}`}>Products</NavLink>
                <NavLink to="/ko-dhanam" onClick={() => setOpen(false)} className={({ isActive }) => `${navLinkClass} ${isActive ? activeClass : ""}`}>Ko Dhanam</NavLink>
              </div>

              <div className="flex items-center gap-4 mt-3 pt-2 border-t">
                <button onClick={() => { setOpen(false); goAuthOr("/wishlist"); }} className="relative p-2 text-gray-600 hover:text-green-600">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                  </svg>
                  {countInWishlist > 0 && (
                    <span className="absolute -top-1 -right-1 text-[10px] bg-red-500 text-white rounded-full px-1">
                      {countInWishlist}
                    </span>
                  )}
                </button>
                <button onClick={() => { setOpen(false); goAuthOr("/cart"); }} className="relative p-2 text-gray-600 hover:text-green-600">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                          d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.293 2.293A1 1 0 004 16h12M7 13v6a2 2 0 002 2h6a2 2 0 002-2v-6"/>
                  </svg>
                  {countInCart > 0 && (
                    <span className="absolute -top-1 -right-1 text-[10px] bg-green-600 text-white rounded-full px-1">
                      {countInCart}
                    </span>
                  )}
                </button>
                <Link to="/profile" onClick={() => setOpen(false)} className="p-2 text-gray-600 hover:text-green-600">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
