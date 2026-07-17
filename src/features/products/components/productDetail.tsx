"use client";

import React from "react";
import { ChevronLeft, Star, Loader2, ShieldAlert } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import AddToCartButton from "@/features/cart/components/AddToCartButton";
import WishlistButton from "@/features/wishlist/components/WishlistButton";
import { useProductHook } from "../hooks/use-product";
import { useAuthStore } from "@/stores/use-auth-store";
import { useCategoryHook } from "@/features/category/hooks/use-category";

interface ProductDetailProps {
  id: string;
}

export default function ProductDetail({ id }: ProductDetailProps) {
  const { useSingleProductQuery } = useProductHook();
  const { user } = useAuthStore();
  const { useCategoriesQuery } = useCategoryHook();
  const searchParams = useSearchParams();

  const {
    data: product,
    isLoading: isProductLoading,
    error: productError,
  } = useSingleProductQuery(id);
  const { data: categories = [] } = useCategoriesQuery({ limit: 1000 });

  const fromDashboard = searchParams
    ? searchParams.get("from") === "dashboard"
    : false;
  const backLinkHref = fromDashboard ? "/products" : "/";
  const backLinkLabel = fromDashboard ? "Back to Inventory" : "Back to shop";
  const isManagementUser = user?.role === "ADMIN" || user?.role === "SELLER";

  if (isProductLoading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-gray-50 text-gray-800">
        <Loader2 size={32} className="animate-spin text-gray-400" />
        <p className="mt-4 text-sm text-gray-500 font-medium">
          Loading product specs...
        </p>
      </div>
    );
  }

  if (productError || !product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-gray-50 text-gray-800 p-4">
        <div className="w-16 h-16 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mb-4">
          <ShieldAlert size={32} />
        </div>
        <h2 className="text-2xl font-extrabold text-gray-900">
          Product Not Found
        </h2>
        <p className="text-gray-500 text-sm mt-2 text-center max-w-sm">
          The requested product details could not be retrieved from the
          marketplace catalog.
        </p>
        <Link
          href="/"
          className="mt-6 px-5 py-2.5 bg-black text-white hover:bg-gray-800 text-sm font-bold rounded-xl transition-all shadow-md"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  // Resolve category name from categories list
  const categoryName =
    categories.find((cat) => cat.id === product.categoryId)?.name || "General";

  return (
    <div className="min-h-screen bg-white md:bg-gray-50 p-4 md:p-12">
      <Link
        href={backLinkHref}
        className="inline-flex items-center gap-2 text-gray-600 hover:text-black mb-8 transition-colors font-semibold"
      >
        <ChevronLeft size={20} /> {backLinkLabel}
      </Link>

      <div className="max-w-6xl mx-auto bg-white rounded-3xl overflow-hidden md:shadow-2xl flex flex-col md:flex-row border border-gray-100">
        <div className="md:w-1/2 p-8 bg-white border-r border-gray-50">
          <div className="flex justify-center items-center h-[400px]">
            <img
              src={product.image}
              alt={product.title}
              className="max-h-full object-contain transition-transform duration-300 hover:scale-105"
            />
          </div>
        </div>
        <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-between">
          <div>
            <span className="text-blue-600 font-extrabold uppercase tracking-widest text-[11px] bg-blue-50 px-2.5 py-1 rounded-full">
              {categoryName}
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-4 mb-4 leading-tight">
              {product.title}
            </h1>
            <div className="flex items-center gap-2 mb-6">
              <div className="flex text-yellow-400">
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
              </div>
              <span className="text-gray-400 text-sm font-semibold">
                (4.5 Rating)
              </span>
            </div>
            <p className="text-gray-600 leading-relaxed mb-8">
              {product.description}
            </p>
          </div>
          <div>
            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-4xl font-extrabold text-gray-900">
                ${product.price}
              </span>
              {product.price && (
                <span className="text-gray-400 line-through font-semibold text-sm">
                  ${Math.floor(product.price * 1.2)}
                </span>
              )}
            </div>
            {!isManagementUser && (
              <div className="flex gap-4">
                <AddToCartButton product={product} />
                <WishlistButton product={product} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
