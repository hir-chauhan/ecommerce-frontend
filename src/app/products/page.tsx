"use client";

import React, { useEffect } from "react";
import ProductInventory from "@/features/products";
import { useAuthStore } from "@/stores/use-auth-store";
import { useRouter } from "next/navigation";
import { Loader2, ShieldAlert } from "lucide-react";

export default function ProductInventoryPage() {
  const { user, isAuthenticated } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-gray-800">
        <Loader2 size={32} className="animate-spin text-gray-400" />
        <p className="mt-4 text-sm text-gray-500 font-medium">Redirecting to login...</p>
      </div>
    );
  }

  if (user?.role !== "ADMIN" && user?.role !== "SELLER") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gray-50 text-gray-800">
        <div className="w-16 h-16 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center mb-4 border border-red-100 shadow-sm">
          <ShieldAlert size={32} />
        </div>
        <h2 className="text-2xl font-extrabold text-gray-900">Access Denied</h2>
        <p className="text-gray-500 text-sm mt-2 max-w-sm text-center font-medium">
          Only sellers or administrators can manage the inventory catalog.
        </p>
      </div>
    );
  }

  return <ProductInventory />;
}
