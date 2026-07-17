"use client";

import React, { useState, useEffect } from "react";
import { useAuthHook } from "../hooks/use-auth";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { useAuthStore } from "@/stores/use-auth-store";
import { toast } from "sonner";

export default function RegisterForm() {
  const { register, isRegistering } = useAuthHook();
  const router = useRouter();
  const { isAuthenticated, user } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated && user && user.role) {
      if (user.role === "ADMIN") {
        router.push("/dashboard");
      } else if (user.role === "SELLER") {
        router.push("/seller-dashboard");
      } else {
        router.push("/");
      }
    }
  }, [isAuthenticated, user, router]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"USER" | "SELLER">("USER");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
  }>({});

  const validate = () => {
    const newErrors: { name?: string; email?: string; password?: string } = {};

    if (!name.trim()) {
      newErrors.name = "Full Name is required";
    }

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Invalid email format";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setErrors({});

    if (!validate()) {
      return;
    }

    try {
      const response = await register({
        name: name.trim(),
        email: email.trim(),
        password,
        role,
      });
      if (response && response.success) {
        toast.success("Account created successfully! Please sign in.");
        setTimeout(() => {
          router.push("/login");
        }, 1500);
      } else {
        setErrorMsg(response?.message || "Registration failed");
      }
    } catch (err: any) {
      setErrorMsg(err.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <div className="w-full max-w-md p-8 bg-white/70 backdrop-blur-md rounded-2xl border border-gray-100 shadow-xl">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
          Create Account
        </h2>
        <p className="text-gray-500 mt-2 text-sm">
          Join us today to start shopping
        </p>
      </div>

      {errorMsg && (
        <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-lg text-sm font-medium">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Full Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors({ ...errors, name: "" });
            }}
            className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 focus:border-transparent ${
              errors.name
                ? "border-red-300 focus:ring-red-500"
                : "border-gray-200 focus:ring-black"
            }`}
            placeholder="John Doe"
            disabled={isRegistering}
          />
          {errors.name && (
            <p className="mt-1.5 text-xs text-red-500 font-semibold pl-1">
              {errors.name}
            </p>
          )}
        </div>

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
            disabled={isRegistering}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-500 font-semibold pl-1">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Account Type
          </label>
          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => setRole("USER")}
              className={`py-3 rounded-xl border font-semibold text-sm transition-all flex items-center justify-center cursor-pointer ${
                role === "USER"
                  ? "border-black bg-black text-white"
                  : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
              }`}
              disabled={isRegistering}
            >
              Buyer
            </button>
            <button
              type="button"
              onClick={() => setRole("SELLER")}
              className={`py-3 rounded-xl border font-semibold text-sm transition-all flex items-center justify-center cursor-pointer ${
                role === "SELLER"
                  ? "border-black bg-black text-white"
                  : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
              }`}
              disabled={isRegistering}
            >
              Seller
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors({ ...errors, password: "" });
              }}
              className={`w-full px-4 py-3 rounded-xl border text-sm transition-all pr-12 focus:outline-none focus:ring-2 focus:border-transparent ${
                errors.password
                  ? "border-red-300 focus:ring-red-500"
                  : "border-gray-200 focus:ring-black"
              }`}
              placeholder="••••••••"
              disabled={isRegistering}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          {errors.password && (
            <p className="mt-1.5 text-xs text-red-500 font-semibold pl-1">
              {errors.password}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full py-3.5 bg-black text-white font-bold rounded-xl hover:bg-gray-800 active:bg-black transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg disabled:opacity-50"
          disabled={isRegistering}
        >
          {isRegistering ? (
            <>
              <Loader2 size={18} className="animate-spin" /> Registering...
            </>
          ) : (
            "Create Account"
          )}
        </button>
      </form>

      <div className="mt-8 text-center text-sm text-gray-500">
        Already have an account?{" "}
        <Link href="/login" className="font-bold text-black hover:underline">
          Sign in
        </Link>
      </div>
    </div>
  );
}
