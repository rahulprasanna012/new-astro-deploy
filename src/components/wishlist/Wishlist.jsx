import { useMemo } from "react";
import { useShop } from "../../context/ShopContext";
import ProductCard from "./ProductCard.jsx";

export default function Wishlist() {
  const { wishlist, toggleWishlist, addToCart, moveWishlistToCart } = useShop();

  // Optional: compute how many wishlist items are in stock (for the header hint)
  const inStockCount = useMemo(() => {
    return wishlist.reduce((acc, it) => {
      const stock = Number(it.stock ?? it.quantity ?? 0);
      return acc + (stock > 0 ? 1 : 0);
    }, 0);
  }, [wishlist]);

  return (
    <div
      className="min-h-screen p-10"
      style={{
        background:
          "radial-gradient(circle at 7% 20%, rgba(16,185,129,0.06) 0%, rgba(16,185,129,0.02) 30%), linear-gradient(90deg,#ffffff 0%, #fffaf6 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-lg font-semibold text-gray-800">
            Wishlist ({wishlist.length})
          </h2>

          <div className="flex items-center gap-3">
            {wishlist.length > 0 && (
              <span className="text-xs text-gray-500">
                In stock: {inStockCount}/{wishlist.length}
              </span>
            )}
            <button
              onClick={moveWishlistToCart}
              className="border border-gray-300 rounded px-4 py-2 text-sm bg-white hover:shadow"
              title="Move all available items to cart"
            >
              Move All to Cart
            </button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {wishlist.length === 0 && (
            <div className="col-span-full text-sm text-gray-600">
              Your wishlist is empty. Explore products and add your favorites ♥
            </div>
          )}

          {wishlist.map((item) => {
            const id = item.id || item._id;

            return (
              <ProductCard
                key={id}
                product={item}
                onToggleWishlist={() => toggleWishlist({ id })}
                onAddToCart={() =>
                  addToCart(
                    {
                      id,
                      title: item.name ?? item.title ?? "Unnamed",
                      price: item.price ?? 0,
                      image:
                        item.img?.url ||
                        item.img?.path ||
                        item.image ||
                        item.images?.[0]?.url ||
                        item.images?.[0]?.path ||
                        "",
                      slug: item.slug ?? id,
                      stock: item.stock ?? item.quantity ?? 0,
                    },
                    1
                  )
                }
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
