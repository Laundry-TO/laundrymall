"use client";

import { useState } from "react";
import { Product } from "@/data/products";
import { useCart } from "@/hooks/useCart";
import { ShoppingCart, ChevronsRight, Loader2, Minus, Plus } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ProductBottomBar({
  product,
  variant = "mobile",
}: {
  product: Product;
  variant?: "desktop" | "mobile";
}) {
  const { addItem, isSyncing } = useCart();
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);

  const decrement = () => setQuantity((q) => Math.max(1, q - 1));
  const increment = () => setQuantity((q) => Math.min(999, q + 1));

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, "");
    if (!raw) {
      setQuantity(1);
      return;
    }
    const parsed = parseInt(raw, 10);
    setQuantity(Math.min(999, Math.max(1, parsed)));
  };

  const handleAddToCart = () => {
    addItem(product, quantity);
  };

  const handleBuyNow = () => {
    addItem(product, quantity);
    router.push("/checkout");
  };

  if (variant === "desktop") {
    const totalPrice = product.price * quantity;
    return (
      <div className="space-y-4">
        {/* Quantity Selector & Total */}
        <div className="flex items-center justify-between gap-4 bg-gray-50 border border-gray-200 rounded-2xl p-4">
          <div className="flex items-center gap-4">
            <span className="text-sm font-bold text-gray-900">Quantity</span>
            <div className="flex items-center bg-white border border-gray-200 rounded-xl overflow-hidden shadow-xs">
              <button
                type="button"
                onClick={decrement}
                disabled={quantity <= 1 || isSyncing}
                aria-label="Decrease quantity"
                className="w-10 h-10 flex items-center justify-center text-gray-700 hover:bg-gray-100 disabled:opacity-40 transition cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <input
                type="number"
                min={1}
                max={999}
                value={quantity}
                onChange={handleInputChange}
                aria-label="Product quantity"
                className="w-14 h-10 text-center text-sm font-black text-gray-900 border-x border-gray-200 focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
              <button
                type="button"
                onClick={increment}
                disabled={quantity >= 999 || isSyncing}
                aria-label="Increase quantity"
                className="w-10 h-10 flex items-center justify-center text-gray-700 hover:bg-gray-100 disabled:opacity-40 transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="text-right">
            <p className="text-[11px] font-medium text-gray-500 uppercase tracking-wider">
              Total ({quantity} {quantity === 1 ? "unit" : "units"})
            </p>
            <p className="text-xl font-black text-gray-900">
              ₹{totalPrice.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
            </p>
          </div>
        </div>

        {/* Inline Action Buttons */}
        <div className="flex gap-3">
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={isSyncing}
            className="flex-1 py-3.5 px-6 bg-white border-2 border-blue-700 text-blue-700 font-bold text-sm rounded-xl flex items-center justify-center gap-2 hover:bg-blue-50 transition-colors disabled:opacity-60 cursor-pointer"
          >
            {isSyncing ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <ShoppingCart className="w-4 h-4" />
            )}
            {isSyncing ? "Adding..." : `Add ${quantity} to Cart`}
          </button>
          <button
            type="button"
            onClick={handleBuyNow}
            disabled={isSyncing}
            className="flex-1 py-3.5 px-6 bg-blue-700 text-white font-bold text-sm rounded-xl flex items-center justify-center gap-1.5 hover:bg-blue-800 transition-colors disabled:opacity-70 shadow-sm cursor-pointer"
          >
            <ChevronsRight className="w-4 h-4" />
            Buy Now
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-[100] flex shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
      <button
        onClick={handleAddToCart}
        disabled={isSyncing}
        className="flex-1 py-3.5 bg-white text-blue-700 font-bold text-sm flex items-center justify-center gap-2 border-r border-gray-100 hover:bg-gray-50 transition-colors disabled:opacity-60"
      >
        {isSyncing ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <ShoppingCart className="w-4 h-4" />
        )}
        {isSyncing ? "Adding..." : "Add to Cart"}
      </button>
      <button
        onClick={handleBuyNow}
        disabled={isSyncing}
        className="flex-1 py-3.5 bg-blue-700 text-white font-bold text-sm flex items-center justify-center gap-1.5 hover:bg-blue-800 transition-colors disabled:opacity-70"
      >
        <ChevronsRight className="w-4 h-4" />
        Buy Now
      </button>
    </div>
  );
}
