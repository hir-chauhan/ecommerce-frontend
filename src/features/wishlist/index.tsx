"use client";

import { useStore } from "@/stores/store";
import ProductCard from "@/features/products/components/productCard";
import { HeartOff, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function WishlistManager() {
  const { wishlist } = useStore();

  if (wishlist.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-4">
        <HeartOff size={48} className="text-gray-300 mb-4" />
        <h2 className="text-2xl font-bold mb-2">Wishlist is empty</h2>
        <Link
          href="/"
          className="bg-black text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 mt-4"
        >
          <ArrowLeft size={20} /> Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6 md:p-12">
      {/* Back Button */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-gray-500 hover:text-black mb-8 transition-colors font-medium"
      >
        <ArrowLeft size={20} /> Back to Shop
      </Link>

      <div className="flex items-center gap-4 mb-8">
        <h1 className="text-3xl font-bold">My Wishlist</h1>
        <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm font-bold">
          {wishlist.length} Items
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {wishlist.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </div>
  );
}
