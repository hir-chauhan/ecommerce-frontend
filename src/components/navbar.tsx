"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "@/stores/store";
import { useAuthStore } from "@/stores/use-auth-store";
import { useUserManagementHook } from "@/features/user-management/hooks/user-management";
import {
  Heart,
  ShoppingCart,
  Store,
  LogOut,
  User as UserIcon,
} from "lucide-react";
import { toast } from "sonner";

export default function Navbar() {
  const { cart, wishlist } = useStore();
  const { user, logout, isAuthenticated, setUser } = useAuthStore();
  const { useProfileQuery } = useUserManagementHook();
  const isManagementUser = user?.role === "ADMIN" || user?.role === "SELLER";
  const { data: updatedUser, error: profileError } =
    useProfileQuery(isAuthenticated);

  const pathname = usePathname() || "";
  const isPanelPage =
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/seller-dashboard") ||
    pathname.startsWith("/products") ||
    pathname.startsWith("/category") ||
    pathname.startsWith("/user-management") ||
    pathname.startsWith("/product/"); // Hide cart/wishlist icons on detail pages for admin/seller

  const isAuthPage =
    pathname === "/login" ||
    pathname === "/register" ||
    pathname === "/forgot-password" ||
    pathname === "/reset-password";

  const hideNavItems = isPanelPage || isAuthPage;

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (updatedUser) {
      setUser(updatedUser);
    }
  }, [updatedUser, setUser]);

  useEffect(() => {
    if (profileError) {
      logout();
    }
  }, [profileError, logout]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Panel Link configuration based on user roles
  const getPanelLink = () => {
    if (!mounted || !isAuthenticated || !user) return null;
    if (user.role === "ADMIN") {
      return { href: "/dashboard", label: "Go to Admin Panel" };
    }
    if (user.role === "SELLER") {
      return { href: "/seller-dashboard", label: "Go to Seller Panel" };
    }
    return null;
  };

  const panel = getPanelLink();

  // Navigation icons configuration
  const NAV_ICONS = [
    {
      href: "/wishlist",
      label: "Wishlist",
      icon: (
        <Heart
          size={24}
          className={
            wishlist.length > 0 ? "text-red-500 fill-red-500" : "text-gray-700"
          }
        />
      ),
      count: wishlist.length,
      badgeBg: "bg-red-500",
    },
    {
      href: "/cart",
      label: "Cart",
      icon: <ShoppingCart size={24} className="text-gray-700" />,
      count: cart.length,
      badgeBg: "bg-black",
    },
  ];

  // Auth Button configuration
  const AUTH_BUTTONS = [
    {
      href: "/login",
      label: "Sign In",
      className:
        "text-sm font-semibold text-gray-700 hover:text-black transition-colors",
    },
    {
      href: "/register",
      label: "Sign Up",
      className:
        "px-4 py-2 bg-black text-white text-sm font-bold rounded-full hover:bg-gray-800 transition-all shadow-md hover:shadow-lg",
    },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo & Navigation */}
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="flex items-center gap-2 font-bold text-xl tracking-tighter"
          >
            <div className="bg-black text-white p-1 rounded-lg">
              <Store size={24} />
            </div>
            <span>
              LUXE<span className="text-blue-600">SHOP</span>
            </span>
          </Link>

          {panel && !hideNavItems && (
            <Link
              href={panel.href}
              className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full hover:bg-blue-100 transition-colors hidden sm:block border border-blue-100 shadow-sm"
            >
              {panel.label}
            </Link>
          )}
        </div>

        {/* Icons & Auth */}
        <div className="flex items-center gap-6">
          {!hideNavItems &&
            !isManagementUser &&
            NAV_ICONS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative p-2 hover:bg-gray-100 rounded-full transition-colors"
                title={item.label}
              >
                {item.icon}
                {item.count > 0 && (
                  <span
                    className={`absolute top-0 right-0 ${item.badgeBg} text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-white`}
                  >
                    {item.count}
                  </span>
                )}
              </Link>
            ))}

          {!hideNavItems && !isManagementUser && (
            <span className="h-6 w-px bg-gray-200" />
          )}

          {mounted && isAuthenticated && user ? (
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="w-9 h-9 rounded-full bg-black border border-gray-200 flex items-center justify-center text-white hover:bg-gray-800 font-extrabold cursor-pointer transition-all overflow-hidden shadow-sm"
              >
                {user.name
                  ? user.name[0].toUpperCase()
                  : user.email
                    ? user.email[0].toUpperCase()
                    : "U"}
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2.5 w-64 bg-white border border-gray-150 rounded-2xl p-4 shadow-xl space-y-4 text-left z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="space-y-1">
                    <p className="font-extrabold text-gray-900 text-sm leading-tight">
                      {user.name ||
                        (user.email ? user.email.split("@")[0] : "User")}
                    </p>
                    <p className="text-[11px] text-gray-500 font-semibold">
                      {user.email}
                    </p>
                    <div className="mt-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[9px] font-extrabold bg-blue-50 text-blue-600 border border-blue-100 uppercase tracking-wide">
                        {user.role === "ADMIN" ? "Super Admin" : user.role}
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-gray-100 pt-3 flex flex-col gap-1">
                    <Link
                      href="/profile"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2.5 text-xs font-bold text-gray-700 hover:text-black hover:bg-gray-50 rounded-xl transition-all"
                    >
                      <div className="p-1.5 bg-blue-50 rounded-lg text-blue-600">
                        <UserIcon size={14} />
                      </div>
                      <span>Profile</span>
                    </Link>

                    <button
                      onClick={() => {
                        setDropdownOpen(false);
                        logout();
                        toast.success("Signed out successfully");
                      }}
                      className="flex items-center gap-2.5 w-full text-left px-3 py-2.5 text-xs font-bold text-red-600 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all cursor-pointer"
                    >
                      <div className="p-1.5 bg-red-50 rounded-lg text-red-600">
                        <LogOut size={14} />
                      </div>
                      <span>Sign out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : mounted ? (
            <div className="flex items-center gap-3">
              {AUTH_BUTTONS.map((btn) => (
                <Link key={btn.href} href={btn.href} className={btn.className}>
                  {btn.label}
                </Link>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </nav>
  );
}
