"use client";

import React, { useState, useEffect } from "react";
import { useAuthStore } from "@/stores/use-auth-store";
import { useUserManagementHook } from "@/features/user-management/hooks/user-management";
import { Loader2, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import ProfileDetails from "./components/profileDetails";
import ChangePassword from "./components/changePassword";
import ResetPassword from "./components/resetPassword";

export default function Profile() {
  const { user: authUser, isAuthenticated, setUser } = useAuthStore();
  const router = useRouter();
  const { useProfileQuery } = useUserManagementHook();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  const {
    data: profileData,
    isLoading: isLoadingProfile,
    refetch,
  } = useProfileQuery(isAuthenticated);

  const [activeTab, setActiveTab] = useState<"profile" | "password" | "reset">(
    "profile",
  );

  if (!isAuthenticated || (isLoadingProfile && !authUser)) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-gray-800">
        <Loader2 size={32} className="animate-spin text-gray-400" />
        <p className="mt-4 text-sm text-gray-500 font-medium">
          Loading profile...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50/50 text-gray-800 py-12 px-4 md:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-black transition-colors cursor-pointer group"
          >
            <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
            Back
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-8 border-b border-gray-255 pb-2">
          <button
            onClick={() => setActiveTab("profile")}
            className={`pb-2 text-sm md:text-base font-extrabold transition-all cursor-pointer ${
              activeTab === "profile"
                ? "text-black border-b-2 border-black"
                : "text-gray-400 hover:text-black"
            }`}
          >
            Profile Information
          </button>
          {/* <button
            onClick={() => setActiveTab("password")}
            className={`pb-2 text-sm md:text-base font-extrabold transition-all cursor-pointer ${
              activeTab === "password"
                ? "text-black border-b-2 border-black"
                : "text-gray-400 hover:text-black"
            }`}
          >
            Change Password
          </button> */}
          <button
            onClick={() => setActiveTab("reset")}
            className={`pb-2 text-sm md:text-base font-extrabold transition-all cursor-pointer ${
              activeTab === "reset"
                ? "text-black border-b-2 border-black"
                : "text-gray-400 hover:text-black"
            }`}
          >
            Reset Password
          </button>
        </div>

        {/* Tab Content Box */}
        {activeTab === "profile" && (
          <ProfileDetails
            profileData={profileData}
            refetch={refetch}
            authUser={authUser}
            setUser={setUser}
          />
        )}

        {activeTab === "password" && <ChangePassword />}

        {activeTab === "reset" && (
          <ResetPassword
            defaultEmail={profileData?.email || authUser?.email || ""}
          />
        )}
      </div>
    </div>
  );
}
