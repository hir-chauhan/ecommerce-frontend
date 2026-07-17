"use client";

import React, { useEffect } from "react";
import UserManagement from "@/features/user-management";
import { useAuthStore } from "@/stores/use-auth-store";
import { useRouter } from "next/navigation";
import { Loader2, ShieldAlert } from "lucide-react";

export default function UserManagementPage() {
  const { user, isAuthenticated } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    // If not authenticated, redirect to login
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center">
        <Loader2 size={32} className="animate-spin text-gray-400" />
        <p className="mt-4 text-sm text-gray-500 font-medium">Redirecting to login...</p>
      </div>
    );
  }

  // Double check admin privileges
  if (user?.role !== "ADMIN") {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-4">
        <div className="w-16 h-16 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mb-4">
          <ShieldAlert size={32} />
        </div>
        <h2 className="text-2xl font-extrabold text-gray-900">Access Denied</h2>
        <p className="text-gray-500 text-sm mt-2 max-w-sm text-center">
          You do not have administrator permissions to access the user administration console.
        </p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50/50 pb-20">
      <UserManagement />
    </main>
  );
}
