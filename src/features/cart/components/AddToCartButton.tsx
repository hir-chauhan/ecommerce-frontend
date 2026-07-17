"use client";

import { useStore } from "@/stores/store";
import { ShoppingCart } from "lucide-react";

export default function AddToCartButton({ product }: any) {
  const { cart, addToCart, removeFromCart, updateQuantity } = useStore();

  const cartItem = cart.find((item) => item.id === product.id);

  const handleAdd = () => {
    addToCart(product);
  };

  if (cartItem) {
    return (
      <div className="flex gap-3">
        <button
          disabled
          className="w-48 bg-gray-50 text-gray-400 h-12 rounded-xl font-bold flex items-center justify-center gap-2 text-sm border border-gray-200 cursor-not-allowed select-none"
        >
          ✓ Added to Cart
        </button>
        <div className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-xl font-bold overflow-hidden h-12 w-32 shadow-sm">
          <button
            onClick={() => {
              if (cartItem.quantity > 1) {
                updateQuantity(product.id, cartItem.quantity - 1);
              } else {
                removeFromCart(product.id);
              }
            }}
            className="flex-1 h-full text-gray-500 hover:text-black hover:bg-gray-200/50 transition-all cursor-pointer select-none text-xl flex items-center justify-center"
          >
            -
          </button>
          <span className="text-gray-800 select-none text-base font-extrabold w-6 text-center">
            {cartItem.quantity}
          </span>
          <button
            onClick={() => {
              updateQuantity(product.id, cartItem.quantity + 1);
            }}
            className="flex-1 h-full text-gray-500 hover:text-black hover:bg-gray-200/50 transition-all cursor-pointer select-none text-xl flex items-center justify-center"
          >
            +
          </button>
        </div>
      </div>
    );
  }

  return (
    <button
      onClick={handleAdd}
      className="w-48 bg-black text-white h-12 rounded-xl font-bold hover:bg-gray-800 transition-all flex items-center justify-center gap-3 cursor-pointer text-sm shadow-sm hover:shadow"
    >
      <ShoppingCart size={18} /> Add to Cart
    </button>
  );
}