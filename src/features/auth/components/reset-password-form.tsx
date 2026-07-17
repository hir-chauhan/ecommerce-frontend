"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useAuthHook } from "../hooks/use-auth";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, KeyRound, Loader2, Eye, EyeOff } from "lucide-react";

function ResetPasswordFormContent() {
  const { resetPassword, isResetting } = useAuthHook();
  const router = useRouter();
  const searchParams = useSearchParams();

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [errors, setErrors] = useState<{
    email?: string;
    otp?: string;
    newPassword?: string;
  }>({});

  useEffect(() => {
    const emailParam = searchParams.get("email");
    if (emailParam) {
      setEmail(emailParam);
    }
  }, [searchParams]);

  const validate = () => {
    const newErrors: { email?: string; otp?: string; newPassword?: string } =
      {};

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Invalid email format";
    }

    if (!otp.trim()) {
      newErrors.otp = "OTP is required";
    } else if (!/^\d{6}$/.test(otp)) {
      newErrors.otp = "OTP must be exactly 6 digits";
    }

    if (!newPassword) {
      newErrors.newPassword = "Password is required";
    } else if (newPassword.length < 6) {
      newErrors.newPassword = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");
    setErrors({});

    if (!validate()) {
      return;
    }

    try {
      const response = await resetPassword({ email, otp, newPassword });
      if (response && response.success) {
        setSuccessMsg("Password reset successfully! Redirecting to login...");
        setTimeout(() => {
          router.push("/login");
        }, 1500);
      } else {
        setErrorMsg(response?.message || "Invalid OTP or request failed");
      }
    } catch (err: any) {
      setErrorMsg(err.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <div className="w-full max-w-md p-8 bg-white/70 backdrop-blur-md rounded-2xl border border-gray-100 shadow-xl">
      <div className="mb-6">
        <Link
          href="/forgot-password"
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-black transition-colors"
        >
          <ArrowLeft size={16} /> Back to Forgot Password
        </Link>
      </div>

      <div className="text-center mb-8">
        <div className="w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center mx-auto mb-4">
          <KeyRound size={24} />
        </div>
        <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
          Reset Password
        </h2>
        <p className="text-gray-500 mt-2 text-sm font-normal">
          Enter the OTP sent to your email and your new password.
        </p>
      </div>

      {errorMsg && (
        <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-lg text-sm font-medium">
          {errorMsg}
        </div>
      )}

      {successMsg && (
        <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-500 text-green-700 rounded-lg text-sm font-medium">
          {successMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors({ ...errors, email: "" });
            }}
            className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 focus:border-transparent ${
              errors.email
                ? "border-red-300 focus:ring-red-500"
                : "border-gray-200 focus:ring-black"
            }`}
            placeholder="you@example.com"
            disabled={isResetting}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-500 font-semibold pl-1">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            One-Time Password (OTP)
          </label>
          <input
            type="text"
            value={otp}
            onChange={(e) => {
              setOtp(e.target.value);
              if (errors.otp) setErrors({ ...errors, otp: "" });
            }}
            className={`w-full px-4 py-3 rounded-xl border text-sm transition-all tracking-widest text-center text-lg font-bold focus:outline-none focus:ring-2 focus:border-transparent ${
              errors.otp
                ? "border-red-300 focus:ring-red-500"
                : "border-gray-200 focus:ring-black"
            }`}
            placeholder="123456"
            maxLength={6}
            disabled={isResetting}
          />
          {errors.otp && (
            <p className="mt-1.5 text-xs text-red-500 font-semibold text-center pl-1">
              {errors.otp}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            New Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={newPassword}
              onChange={(e) => {
                setNewPassword(e.target.value);
                if (errors.newPassword)
                  setErrors({ ...errors, newPassword: "" });
              }}
              className={`w-full px-4 py-3 rounded-xl border text-sm transition-all pr-12 focus:outline-none focus:ring-2 focus:border-transparent ${
                errors.newPassword
                  ? "border-red-300 focus:ring-red-500"
                  : "border-gray-200 focus:ring-black"
              }`}
              placeholder="••••••••"
              disabled={isResetting}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          {errors.newPassword && (
            <p className="mt-1.5 text-xs text-red-500 font-semibold pl-1">
              {errors.newPassword}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full py-3.5 bg-black text-white font-bold rounded-xl hover:bg-gray-800 active:bg-black transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg disabled:opacity-50"
          disabled={isResetting}
        >
          {isResetting ? (
            <>
              <Loader2 size={18} className="animate-spin" /> Resetting...
            </>
          ) : (
            "Reset Password"
          )}
        </button>
      </form>
    </div>
  );
}

export default function ResetPasswordForm() {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-md p-8 bg-white/70 backdrop-blur-md rounded-2xl border border-gray-100 shadow-xl flex items-center justify-center">
          <Loader2 size={32} className="animate-spin text-gray-600" />
        </div>
      }
    >
      <ResetPasswordFormContent />
    </Suspense>
  );
}
