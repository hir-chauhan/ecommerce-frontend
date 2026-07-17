"use client";

import React, { useEffect } from "react";
import Dashboard from "@/features/dashboard";
import { useAuthStore } from "@/stores/use-auth-store";
import { useRouter } from "next/navigation";
import { Loader2, ShieldAlert } from "lucide-react";

export default function DashboardPage() {
  const { user, isAuthenticated } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#0B0819] text-white">
        <Loader2 size={32} className="animate-spin text-gray-500" />
        <p className="mt-4 text-sm text-gray-400 font-medium">Redirecting to login...</p>
      </div>
    );
  }

  if (user?.role !== "ADMIN") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-[#0B0819] text-white">
        <div className="w-16 h-16 bg-red-500/10 text-red-500 rounded-2xl flex items-center justify-center mb-4 border border-red-500/20">
          <ShieldAlert size={32} />
        </div>
        <h2 className="text-2xl font-extrabold text-white">Access Denied</h2>
        <p className="text-gray-400 text-sm mt-2 max-w-sm text-center font-medium">
          You do not have administrator permissions to access the analytics dashboard.
        </p>
      </div>
    );
  }

  return <Dashboard />;
}
