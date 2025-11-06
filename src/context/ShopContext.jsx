// src/context/ShopContext.jsx
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { isLoggedIn, getAuthHeaders } from "../utils/auth";

const ShopContext = createContext(null);
const ensureArray = (v) => (Array.isArray(v) ? v : []);

export function ShopProvider({ children }) {
  // in-memory only
  const [{ cart, wishlist, coupon }, setState] = useState({
    cart: [],
    wishlist: [],
    coupon: null,
  });

  // hydrate from server on login
  useEffect(() => {
    if (!isLoggedIn()) return;
    (async () => {
      try {
        const api = import.meta.env.VITE_API_URL;
        const [cartRes, wishlistRes] = await Promise.all([
          fetch(`${api}/cart`, {
            headers: { Accept: "application/json", ...getAuthHeaders() },
            credentials: "include",
          }),
          fetch(`${api}/wishlist`, {
            headers: { Accept: "application/json", ...getAuthHeaders() },
            credentials: "include",
          }),
        ]);

        const cartData = cartRes.ok ? await cartRes.json() : [];
        const wishlistData = wishlistRes.ok ? await wishlistRes.json() : [];

        const nextCart =
          Array.isArray(cartData?.items) ? cartData.items :
          Array.isArray(cartData) ? cartData : [];

        const nextWishlist =
          Array.isArray(wishlistData?.items) ? wishlistData.items :
          Array.isArray(wishlistData) ? wishlistData : [];

        setState((prev) => ({ ...prev, cart: nextCart, wishlist: nextWishlist }));
      } catch (e) {
        console.warn("[hydrate] failed:", e?.message || e);
      }
    })();
  }, []);

  // guards
  const safeCart = ensureArray(cart);
  const safeWishlist = ensureArray(wishlist);
  const wishlistIds = useMemo(() => new Set(safeWishlist.map((w) => w.id)), [safeWishlist]);

  const inCart = (id) => safeCart.some((c) => c.id === id);
  const inWishlist = (id) => wishlistIds.has(id);

  // -------- server helpers --------
  const addToCartServer = async (product, qty = 1) => {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/cart/add`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...getAuthHeaders(),
      },
      credentials: "include",
      body: JSON.stringify({ productId: product.id, quantity: qty }),
    });
    if (!res.ok) throw new Error("Failed to add to cart");
    const data = await res.json();
    return Array.isArray(data?.items) ? data.items : ensureArray(data);
  };

  const updateCartServer = async (id, qty) => {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/cart/update`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...getAuthHeaders(),
      },
      credentials: "include",
      body: JSON.stringify({ productId: id, quantity: qty }),
    });
    if (!res.ok) throw new Error("Failed to update cart quantity");
    const data = await res.json();
    return Array.isArray(data?.items) ? data.items : ensureArray(data);
  };

  const removeFromCartServer = async (id) => {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/cart/remove/${id}`, {
      method: "DELETE",
      headers: { Accept: "application/json", ...getAuthHeaders() },
      credentials: "include",
    });
    if (!res.ok) throw new Error("Failed to remove item");
    const data = await res.json();
    if (Array.isArray(data?.cart?.items)) return data.cart.items;
    if (Array.isArray(data?.items)) return data.items;
    return ensureArray(data);
  };

  const clearCartServer = async () => {
    try {
      await fetch(`${import.meta.env.VITE_API_URL}/cart/clear`, {
        method: "DELETE",
        headers: { Accept: "application/json", ...getAuthHeaders() },
        credentials: "include",
      });
    } catch (e) {
      console.warn("[cart-clear] server failed:", e?.message || e);
    }
  };

  // coupon helper (router: /cart/apply-coupon)
  const applyCouponServer = async (code) => {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/cart/apply-coupon`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...getAuthHeaders(),
      },
      credentials: "include",
      body: JSON.stringify({ code }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data?.message || "Failed to apply coupon");
    return data?.coupon || null;
  };

  // -------- actions --------
  const addToCart = (product, qty = 1) => {
    if (isLoggedIn()) {
      (async () => {
        try {
          const serverCart = await addToCartServer(product, qty);
          setState((prev) => ({ ...prev, cart: serverCart }));
        } catch (err) {
          console.warn("[cart-add] fallback local:", err?.message || err);
          setState((prev) => {
            const curr = ensureArray(prev.cart);
            const idx = curr.findIndex((c) => c.id === product.id);
            const next = [...curr];
            if (idx === -1) {
              next.push({
                id: product.id,
                title: product.title || product.name,
                price: product.price,
                image: product.image?.url || product.image || product.img || product.images?.main || "",
                slug: product.slug,
                qty: Math.max(1, qty),
              });
            } else {
              next[idx] = { ...next[idx], qty: next[idx].qty + Math.max(1, qty) };
            }
            return { ...prev, cart: next };
          });
        }
      })();
    } else {
      // guest
      setState((prev) => {
        const curr = ensureArray(prev.cart);
        const idx = curr.findIndex((c) => c.id === product.id);
        const next = [...curr];
        if (idx === -1) {
          next.push({
            id: product.id,
            title: product.title || product.name,
            price: product.price,
            image: product.image || product.img || product.images?.main || "",
            slug: product.slug,
            qty: Math.max(1, qty),
          });
        } else {
          next[idx] = { ...next[idx], qty: next[idx].qty + Math.max(1, qty) };
        }
        return { ...prev, cart: next };
      });
    }
  };

  // OPTIMISTIC qty update + server sync
  const setQty = (id, qty) => {
    const nextQty = Math.max(1, Number(qty) || 1);

    // optimistic update immediately
    setState((prev) => ({
      ...prev,
      cart: ensureArray(prev.cart).map((c) =>
        c.id === id ? { ...c, qty: nextQty } : c
      ),
    }));

    if (isLoggedIn()) {
      (async () => {
        try {
          const updated = await updateCartServer(id, nextQty);
          setState((prev) => ({ ...prev, cart: updated }));
        } catch (err) {
          console.warn("[cart-update] server failed; keeping optimistic value:", err?.message || err);
        }
      })();
    }
  };

  const removeFromCart = (id) => {
    if (isLoggedIn()) {
      (async () => {
        try {
          const updated = await removeFromCartServer(id);
          setState((prev) => ({ ...prev, cart: updated }));
        } catch (err) {
          console.warn("[cart-remove] fallback local:", err?.message || err);
          setState((prev) => ({
            ...prev,
            cart: ensureArray(prev.cart).filter((c) => c.id !== id),
          }));
        }
      })();
    } else {
      setState((prev) => ({
        ...prev,
        cart: ensureArray(prev.cart).filter((c) => c.id !== id),
      }));
    }
  };

  const clearCart = () => {
    if (isLoggedIn()) {
      (async () => {
        await clearCartServer();
        setState((prev) => ({ ...prev, cart: [] }));
      })();
    } else {
      setState((prev) => ({ ...prev, cart: [] }));
    }
  };

  // wishlist helpers (unchanged from your version, trimmed for brevity)
  const addToWishlistServer = async (product) => {
    const body = {
      id: product.id,
      name: product.title || product.name,
      price: product.price,
      img:
        product.image?.url ??
        product.image ??
        product.img ??
        product.images?.url ??
        product.images?.main ??
        "",
      slug: product.slug,
      original: product.original,
      comments: product.comments,
    };
    const res = await fetch(`${import.meta.env.VITE_API_URL}/wishlist/add`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...getAuthHeaders(),
      },
      credentials: "include",
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error("add to wishlist failed");
    const data = await res.json();
    return Array.isArray(data?.items) ? data.items : ensureArray(data);
  };

  const removeFromWishlistServer = async (id) => {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/wishlist/remove`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...getAuthHeaders(),
      },
      credentials: "include",
      body: JSON.stringify({ id }),
    });
    if (!res.ok) throw new Error("remove from wishlist failed");
    const data = await res.json();
    return Array.isArray(data?.items) ? data.items : ensureArray(data);
  };

  const moveWishlistToCartServer = async () => {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/wishlist/move-to-cart`, {
      method: "POST",
      headers: { Accept: "application/json", ...getAuthHeaders() },
      credentials: "include",
    });
    if (!res.ok) throw new Error("move to cart failed");
    const data = await res.json();
    return {
      cart: Array.isArray(data?.cart) ? data.cart : [],
      wishlist: Array.isArray(data?.wishlist) ? data.wishlist : [],
    };
  };

  const toggleWishlist = (product) => {
    if (isLoggedIn()) {
      (async () => {
        try {
          const exists = safeWishlist.some((w) => w.id === product.id);
          const next = exists
            ? await removeFromWishlistServer(product.id)
            : await addToWishlistServer(product);
          setState((prev) => ({ ...prev, wishlist: ensureArray(next) }));
        } catch {
          setState((prev) => {
            const curr = ensureArray(prev.wishlist);
            const existsLocal = curr.some((w) => w.id === product.id);
            return {
              ...prev,
              wishlist: existsLocal
                ? curr.filter((w) => w.id !== product.id)
                : [
                    ...curr,
                    {
                      id: product.id,
                      name: product.title || product.name,
                      price: product.price,
                      img: product.image || product.img || product.images?.main,
                      slug: product.slug,
                    },
                  ],
            };
          });
        }
      })();
    } else {
      setState((prev) => {
        const curr = ensureArray(prev.wishlist);
        const exists = curr.some((w) => w.id === product.id);
        return {
          ...prev,
          wishlist: exists
            ? curr.filter((w) => w.id !== product.id)
            : [
                ...curr,
                {
                  id: product.id,
                  name: product.title || product.name,
                  price: Number(product.price) || 0,
                  img: product.image || product.img || product.images?.main,
                  slug: product.slug,
                },
              ],
        };
      });
    }
  };

  const moveWishlistToCart = () => {
    if (isLoggedIn()) {
      (async () => {
        try {
          const { cart: serverCart, wishlist: serverWishlist } =
            await moveWishlistToCartServer();
            
          setState({
            cart: ensureArray(serverCart),
            wishlist: ensureArray(serverWishlist),
            coupon,
          });
        } catch (err) {
          console.warn("[wishlist-move] fallback local:", err?.message || err);
          setState((prev) => {
            const src = ensureArray(prev.wishlist);
            let nextCart = ensureArray(prev.cart).slice();

            
            
            src.forEach((w) => {
              const idx = nextCart.findIndex((c) => c.id === w.id);
              if (idx === -1) {
                nextCart.push({
                  id: w.id,
                  title: w.name,
                  price: w.price,
                  image: w.img,
                  slug: w.slug,
                  qty: 1,
                });
              } else {
                nextCart[idx] = { ...nextCart[idx], qty: nextCart[idx].qty + 1 };
              }
            });
            return { cart: nextCart, wishlist: [], coupon: prev.coupon || null };
          });
        }
      })();
    } else {
      setState((prev) => {
        const src = ensureArray(prev.wishlist);
        let nextCart = ensureArray(prev.cart).slice();
        src.forEach((w) => {
          const idx = nextCart.findIndex((c) => c.id === w.id);
          if (idx === -1)
            nextCart.push({
              id: w.id,
              title: w.name,
              price: w.price,
              image: w.img,
              slug: w.slug,
              qty: 1,
            });
          else nextCart[idx] = { ...nextCart[idx], qty: nextCart[idx].qty + 1 };
        });
        return { cart: nextCart, wishlist: [], coupon: prev.coupon || null };
      });
    }
  };

  // -------- derived totals --------
  const subtotal = useMemo(
    () =>
      ensureArray(safeCart).reduce(
        (acc, it) => acc + (Number(it.price) || 0) * (Number(it.qty) || 0),
        0
      ),
    [safeCart]
  );

  const discount = useMemo(() => {
    if (!coupon) return 0;
    if (typeof coupon.discount === "number")
      return Math.max(0, Math.min(subtotal, coupon.discount));
    if (coupon.discountType === "percentage" && typeof coupon.discountValue === "number") {
      const pct = Math.max(0, Math.min(100, coupon.discountValue));
      return +(subtotal * (pct / 100)).toFixed(2);
    }
    if (coupon.discountType === "fixed" && typeof coupon.discountValue === "number") {
      return Math.max(0, Math.min(subtotal, coupon.discountValue));
    }
    return 0;
  }, [coupon, subtotal]);

  const totalAfterDiscount = useMemo(
    () => Math.max(0, subtotal - discount),
    [subtotal, discount]
  );

  const value = {
    cart: safeCart,
    wishlist: safeWishlist,
    wishlistIds,
    coupon,
    inCart,
    inWishlist,
    addToCart,
    setQty,
    removeFromCart,
    clearCart,
    toggleWishlist,
    moveWishlistToCart,
    applyCouponServer,
 
    subtotal,
    discount,
    totalAfterDiscount,
    countInCart: ensureArray(safeCart).reduce((n, it) => n + (Number(it.qty) || 0), 0),
    countInWishlist: safeWishlist.length,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used within <ShopProvider />");
  return ctx;
}
