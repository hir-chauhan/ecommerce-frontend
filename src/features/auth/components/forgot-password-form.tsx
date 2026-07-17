"use client";

import React, { useState } from "react";
import { useAuthHook } from "../hooks/use-auth";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Loader2, Mail } from "lucide-react";

export default function ForgotPasswordForm() {
  const { forgotPassword, isSubmittingForgot } = useAuthHook();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [errors, setErrors] = useState<{ email?: string }>({});

  const validate = () => {
    const newErrors: { email?: string } = {};

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Invalid email format";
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
      const response = await forgotPassword({ email });
      if (response && response.success) {
        setSuccessMsg("OTP request sent successfully! Redirecting...");
        setTimeout(() => {
          router.push(`/reset-password?email=${encodeURIComponent(email)}`);
        }, 1500);
      } else {
        setErrorMsg(response?.message || "Failed to send reset request");
      }
    } catch (err: any) {
      setErrorMsg(err.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <div className="w-full max-w-md p-8 bg-white/70 backdrop-blur-md rounded-2xl border border-gray-100 shadow-xl">
      <div className="mb-6">
        <Link
          href="/login"
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-black transition-colors"
        >
          <ArrowLeft size={16} /> Back to Login
        </Link>
      </div>

      <div className="text-center mb-8">
        <div className="w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center mx-auto mb-4">
          <Mail size={24} />
        </div>
        <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
          Forgot Password?
        </h2>
        <p className="text-gray-500 mt-2 text-sm">
          Enter your email and we&apos;ll send you an OTP to reset your
          password.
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
            disabled={isSubmittingForgot}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-500 font-semibold pl-1">
              {errors.email}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full py-3.5 bg-black text-white font-bold rounded-xl hover:bg-gray-800 active:bg-black transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg disabled:opacity-50"
          disabled={isSubmittingForgot}
        >
          {isSubmittingForgot ? (
            <>
              <Loader2 size={18} className="animate-spin" /> Sending OTP...
            </>
          ) : (
            "Send Reset Link"
          )}
        </button>
      </form>
    </div>
  );
}
