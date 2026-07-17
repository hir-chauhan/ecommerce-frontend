"use client";

import React, { useState } from "react";
import { KeyRound, Eye, EyeOff, Loader2 } from "lucide-react";
import instance from "@/config/instance/instance";
import { ENDPOINTS } from "@/config/api/endpoints";

interface ResetPasswordProps {
  defaultEmail: string;
}

export default function ResetPassword({ defaultEmail }: ResetPasswordProps) {
  const [email, setEmail] = useState(defaultEmail || "");
  const [otp, setOtp] = useState("123456"); // Static OTP pre-populated for testing
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });

    if (newPassword !== confirmPassword) {
      setMessage({ type: "error", text: "New passwords do not match." });
      return;
    }

    setIsResetting(true);

    try {
      const response = await instance.post({
        url: ENDPOINTS.AUTH.RESET_PASSWORD,
        data: { email: email.trim(), otp: otp.trim(), newPassword },
      });
      if (response?.success || response?.statusCode === 200 || response?.data === null) {
        setMessage({
          type: "success",
          text: "Password reset successfully! You can test it by logging in again.",
        });
        setNewPassword("");
        setConfirmPassword("");
      } else {
        setMessage({
          type: "error",
          text: response?.message || "Failed to reset password.",
        });
      }
    } catch (err: any) {
      setMessage({
        type: "error",
        text: err.message || "An error occurred during password reset.",
      });
    } finally {
      setIsResetting(false);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-3xl p-6 md:p-10 shadow-sm">
      <form onSubmit={handleResetPassword} className="space-y-6 max-w-xl mx-auto">
        <h2 className="text-xl font-extrabold text-gray-900 flex items-center gap-2">
          <KeyRound size={20} className="text-gray-600" /> Reset Password
        </h2>

        {message.text && (
          <div
            className={`p-4 rounded-xl text-xs font-bold border ${
              message.type === "success"
                ? "bg-emerald-50 border-emerald-100 text-emerald-700"
                : "bg-red-50 border-red-100 text-red-700"
            }`}
          >
            {message.text}
          </div>
        )}

        <div className="space-y-4">
          {/* Email Address */}
          <div className="space-y-1.5">
            <label className="text-xs font-extrabold text-gray-400 uppercase tracking-widest pl-1">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-black text-sm text-gray-800"
            />
          </div>

          {/* OTP Code */}
          <div className="space-y-1.5">
            <label className="text-xs font-extrabold text-gray-400 uppercase tracking-widest pl-1">
              OTP Code (Static for Testing)
            </label>
            <input
              type="text"
              required
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="123456"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-black text-sm text-gray-800"
            />
          </div>

          {/* New Password */}
          <div className="space-y-1.5">
            <label className="text-xs font-extrabold text-gray-400 uppercase tracking-widest pl-1">
              New Password
            </label>
            <div className="relative">
              <input
                type={showNew ? "text" : "password"}
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-4 pr-12 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-black text-sm text-gray-800"
              />
              <button
                type="button"
                onClick={() => setShowNew(!showNew)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                {showNew ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {/* Confirm New Password */}
          <div className="space-y-1.5">
            <label className="text-xs font-extrabold text-gray-400 uppercase tracking-widest pl-1">
              Confirm New Password
            </label>
            <div className="relative">
              <input
                type={showConfirm ? "text" : "password"}
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-4 pr-12 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-black text-sm text-gray-800"
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-4 border-t border-gray-150">
          <button
            type="submit"
            disabled={isResetting}
            className="px-6 py-3 bg-black hover:bg-gray-800 text-white font-bold text-sm rounded-xl transition-all shadow-md flex items-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {isResetting ? (
              <>
                <Loader2 size={16} className="animate-spin" /> Resetting...
              </>
            ) : (
              "Reset Password"
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
