"use client";

import React from "react";
import { DashboardSummary } from "../types";
import { Users, Store, Package, DollarSign, ShoppingCart, Clock } from "lucide-react";
import { useRouter } from "next/navigation";

interface DashboardProps {
  summary: DashboardSummary | undefined;
  isLoading: boolean;
}

export default function DashboardStatCard({ summary, isLoading }: DashboardProps) {
  const router = useRouter();

  const statCard = [
    {
      title: "Total Revenue",
      value: summary?.totalRevenue !== undefined && summary?.totalRevenue !== null ? `$${summary.totalRevenue.toLocaleString()}` : "$0",
      icon: <DollarSign className="text-green-600" size={24} />,
      bgColor: "bg-green-50",
      href: null,
    },
    {
      title: "Total Users",
      value: summary?.totalUsers?.toString() ?? "0",
      icon: <Users className="text-blue-600" size={24} />,
      bgColor: "bg-blue-50",
      href: "/user-management?tab=users",
    },
    {
      title: "Total Vendors",
      value: summary?.totalVendors?.toString() ?? "0",
      icon: <Store className="text-cyan-600" size={24} />,
      bgColor: "bg-cyan-50",
      href: "/user-management?tab=vendors",
    },
    {
      title: "Pending Approvals",
      value: summary?.pendingVendorRequests?.toString() ?? "0",
      icon: <Clock className="text-yellow-600" size={24} />,
      bgColor: "bg-yellow-50",
      pulse: summary && (summary.pendingVendorRequests ?? 0) > 0,
      href: "/user-management?tab=vendors",
    },
    {
      title: "Total Products",
      value: summary?.totalProducts?.toString() ?? "0",
      icon: <Package className="text-teal-600" size={24} />,
      bgColor: "bg-teal-50",
      href: "/products",
    },
    {
      title: "Total Categories",
      value: summary?.totalCategories?.toString() ?? "0",
      icon: <ShoppingCart className="text-indigo-600" size={24} />,
      bgColor: "bg-indigo-50",
      href: "/category",
    },
  ];

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-28 bg-white border border-gray-250 rounded-2xl p-6"
          ></div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {statCard.map((item, i) => (
        <div
          key={i}
          onClick={() => item.href && router.push(item.href)}
          className={`bg-white border border-gray-200 rounded-2xl p-6 flex items-center justify-between shadow-sm transition-all hover:scale-[1.02] duration-300 relative overflow-hidden group ${item.href ? "cursor-pointer hover:border-gray-300 hover:shadow-md" : ""}`}
        >
          <div className="absolute -right-10 -bottom-10 w-24 h-24 bg-gradient-to-tr from-gray-50 to-transparent rounded-full blur-xl group-hover:from-blue-50/55 transition-all duration-500" />
          
          <div className="space-y-2">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">{item.title}</p>
            <p className="text-2xl font-extrabold text-gray-900 tracking-tight">{item.value}</p>
          </div>
          
          <div className={`p-4 rounded-xl ${item.bgColor} flex items-center justify-center relative`}>
            {item.pulse && (
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-500 rounded-full animate-ping" />
            )}
            {item.icon}
          </div>
        </div>
      ))}
    </div>
  );
}
