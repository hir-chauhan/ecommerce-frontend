"use client";

import React from "react";
import Link from "next/link";
import { Heart, ShoppingCart } from "lucide-react";
import { useStore } from "@/stores/store";
import { ENDPOINTS } from "@/config/api/endpoints";

import { toast } from "sonner";

export default function ProductCard({ product }: any) {
  const { cart, addToCart, removeFromCart, updateQuantity, addToWishlist, wishlist, removeFromWishlist } = useStore();

  const isWishlisted = wishlist.some((item) => item.id === product.id);
  const cartItem = cart.find((item) => item.id === product.id);

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();

    if (isWishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const handleCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    addToCart(product);
  };

  // Dynamically compute correct detail link path
  const productDetailPath = ENDPOINTS.PRODUCTS.EDIT(product.id).replace("/products/", "/product/");

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-4 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 h-full flex flex-col group">
      <Link href={productDetailPath}>
        <div className="relative aspect-square mb-4 overflow-hidden rounded-xl bg-gray-50">
          <img
            src={product.image}
            alt={product.title}
            className="h-full w-full object-contain p-4 group-hover:scale-110 transition-transform duration-500"
          />
        </div>
      </Link>
      <Link href={productDetailPath}>
        <h2 className="font-semibold text-gray-800 line-clamp-2 text-sm md:text-base flex-grow hover:text-black transition-colors">
          {product.title}
        </h2>
      </Link>
      <div className="mt-4 flex items-center justify-between">
        <div className="flex flex-col">
          {product.discountPrice ? (
            <>
              <p className="text-xl font-bold text-red-600 leading-tight">
                ${product.discountPrice}
              </p>
              <p className="text-xs text-gray-400 line-through font-semibold">
                ${product.price}
              </p>
            </>
          ) : (
            <p className="text-xl font-bold text-gray-900 leading-tight">
              ${product.price}
            </p>
          )}
        </div>
        <div className="flex gap-2 items-center">
          <button
            onClick={handleWishlist}
            className="p-2 rounded-lg border cursor-pointer hover:bg-gray-50 transition-colors h-9 w-9 flex items-center justify-center"
          >
            <Heart
              size={18}
              className={
                isWishlisted
                  ? "text-red-500 fill-red-500"
                  : "text-gray-600"
              }
            />
          </button>
          {cartItem ? (
            <div className="flex items-center bg-gray-100 rounded-lg h-9 border border-gray-200 overflow-hidden">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  if (cartItem.quantity > 1) {
                    updateQuantity(product.id, cartItem.quantity - 1);
                  } else {
                    removeFromCart(product.id);
                  }
                }}
                className="px-2 h-full text-gray-600 font-bold hover:bg-gray-200 transition-colors cursor-pointer select-none text-base w-7 flex items-center justify-center"
              >
                -
              </button>
              <span className="font-bold text-sm text-gray-800 min-w-4 text-center px-1 select-none">
                {cartItem.quantity}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  updateQuantity(product.id, cartItem.quantity + 1);
                }}
                className="px-2 h-full text-gray-600 font-bold hover:bg-gray-200 transition-colors cursor-pointer select-none text-base w-7 flex items-center justify-center"
              >
                +
              </button>
            </div>
          ) : (
            <button
              onClick={handleCart}
              className="p-2 rounded-lg bg-black text-white cursor-pointer hover:bg-gray-800 transition-colors h-9 w-9 flex items-center justify-center"
            >
              <ShoppingCart size={18} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
