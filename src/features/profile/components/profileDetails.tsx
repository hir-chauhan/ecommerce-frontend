"use client";

import React, { useState, useEffect } from "react";
import { User, Mail, Phone, Loader2, CheckCircle2 } from "lucide-react";
import instance from "@/config/instance/instance";

interface ProfileDetailsProps {
  profileData: any;
  refetch: () => void;
  authUser: any;
  setUser: (user: any) => void;
}

export default function ProfileDetails({
  profileData,
  refetch,
  authUser,
  setUser,
}: ProfileDetailsProps) {
  const [name, setName] = useState(authUser?.name || "");
  const [isUpdating, setIsUpdating] = useState(false);
  const [profileMessage, setProfileMessage] = useState({ type: "", text: "" });

  // Load profile values on fetch
  useEffect(() => {
    if (profileData) {
      setName(profileData.name || "");
    }
  }, [profileData]);

  // Handle Save profile info
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileMessage({ type: "", text: "" });
    setIsUpdating(true);

    try {
      const response = await instance.patch({
        url: "/users/profile",
        data: { name },
      });
      if (response?.success || response?.email) {
        setProfileMessage({
          type: "success",
          text: "Profile updated successfully!",
        });
        const updated = response.data || response;
        setUser(updated);
        refetch();
      } else {
        setProfileMessage({
          type: "error",
          text: response?.message || "Failed to update profile.",
        });
      }
    } catch (err: any) {
      setProfileMessage({
        type: "error",
        text: err.message || "An error occurred.",
      });
    } finally {
      setIsUpdating(false);
    }
  };


  const getInitials = () => {
    const displayName =
      name || authUser?.name || authUser?.email?.split("@")[0] || "User";
    const parts = displayName.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return parts[0][0].toUpperCase();
  };

  return (
    <div className="bg-white border border-gray-200 rounded-3xl p-6 md:p-10 shadow-sm flex flex-col md:flex-row gap-10">
      <div className="flex flex-col items-center gap-4 shrink-0 md:w-1/3 border-r border-gray-150 pr-0 md:pr-10">
        <div className="w-36 h-36 rounded-full border-4 border-gray-100 bg-black flex items-center justify-center text-white text-4xl font-extrabold shadow-sm select-none">
          {getInitials()}
        </div>

        <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-extrabold uppercase tracking-wider">
          {profileData?.role === "ADMIN"
            ? "Super Admin"
            : profileData?.role || "USER"}
        </span>

        {profileData?.isApprovedVendor === true && (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-green-50 border border-green-200 text-green-700 text-xs font-extrabold tracking-wider">
            <CheckCircle2 size={12} />
            Approved
          </span>
        )}
      </div>

      <form onSubmit={handleSaveProfile} className="flex-1 space-y-6">
        <h2 className="text-xl font-extrabold text-gray-900 flex items-center gap-2">
          <User size={20} className="text-gray-600" /> Profile Information
        </h2>

        {profileMessage.text && (
          <div
            className={`p-4 rounded-xl text-xs font-bold border ${
              profileMessage.type === "success"
                ? "bg-emerald-50 border-emerald-100 text-emerald-700"
                : "bg-red-50 border-red-100 text-red-700"
            }`}
          >
            {profileMessage.text}
          </div>
        )}

        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-extrabold text-gray-400 uppercase tracking-widest pl-1">
              Full Name
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                <User size={16} />
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Full Name"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-black text-sm text-gray-800"
              />
            </div>
          </div>

          <div className="space-y-1.5 opacity-70">
            <label className="text-xs font-extrabold text-gray-400 uppercase tracking-widest pl-1">
              Email Address
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                <Mail size={16} />
              </span>
              <input
                type="email"
                readOnly
                value={profileData?.email || ""}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-500 cursor-not-allowed"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-4 border-t border-gray-150">
          <button
            type="submit"
            disabled={isUpdating}
            className="px-6 py-3 bg-black hover:bg-gray-800 text-white font-bold text-sm rounded-xl transition-all shadow-md flex items-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {isUpdating ? (
              <>
                <Loader2 size={16} className="animate-spin" /> Saving...
              </>
            ) : (
              "Save Changes"
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
