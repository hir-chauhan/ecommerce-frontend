"use client";

import { useStore } from "@/stores/store";
import { Heart } from "lucide-react";

export default function WishlistButton({ product }: any) {
  const { wishlist, addToWishlist, removeFromWishlist } = useStore();

  const isWishlisted = wishlist.some((p) => p.id === product.id);

  const toggleWishlist = () => {
    if (isWishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <button
      onClick={toggleWishlist}
      className="p-3 border rounded-xl"
    >
      <Heart
        className={
          isWishlisted
            ? "text-red-500 fill-red-500"
            : "text-gray-600"
        }
      />
    </button>
  );
}