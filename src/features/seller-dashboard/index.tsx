"use client";

import React, { useEffect } from "react";
import { useAuthStore } from "@/stores/use-auth-store";
import { useRouter } from "next/navigation";
import {
  Loader2,
  ShieldAlert,
  AlertTriangle,
  Package,
  DollarSign,
  Clock,
} from "lucide-react";
import { useSellerDashboardQuery } from "@/features/seller-dashboard/hooks/use-seller-dashboard";
import Sidebar from "@/components/sidebar";
import CommonTable from "@/components/commonTable";
import { TableRow, TableCell } from "@/components/ui/table";

export default function SellerDashboard() {
  const { user, isAuthenticated } = useAuthStore();
  const router = useRouter();

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  // Fetch Seller Dashboard Analytics via Custom Hook
  const { data: sellerDashboardData, isLoading: isSellerDashboardLoading } =
    useSellerDashboardQuery(
      isAuthenticated,
      user?.role,
      user?.isApprovedVendor,
    );

  const analytics = sellerDashboardData?.data ?? sellerDashboardData;

  if (!isAuthenticated) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center">
        <Loader2 size={32} className="animate-spin text-gray-400" />
        <p className="mt-4 text-sm text-gray-500 font-medium">
          Redirecting to login...
        </p>
      </div>
    );
  }

  if (user?.role !== "SELLER" && user?.role !== "ADMIN") {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-4">
        <div className="w-16 h-16 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mb-4">
          <ShieldAlert size={32} />
        </div>
        <h2 className="text-2xl font-extrabold text-gray-900">Access Denied</h2>
        <p className="text-gray-500 text-sm mt-2 max-w-sm text-center">
          You must be registered as a Seller/Vendor to access this portal.
        </p>
      </div>
    );
  }

  const isApproved = user?.isApprovedVendor === true;

  return (
    <div className="w-full min-h-screen bg-gray-50/50 text-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar navigation */}
          <Sidebar />

          {/* Main Dashboard Content */}
          <div className="flex-1 space-y-8">
            {/* Banner Status — only show warning if not yet approved */}
            {!isApproved && (
              <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-2xl shadow-sm space-y-3">
                <div className="flex items-center gap-3 text-amber-800">
                  <AlertTriangle size={24} />
                  <h3 className="font-extrabold text-lg">
                    Vendor Registration Pending Approval
                  </h3>
                </div>
                <p className="text-amber-700 text-sm leading-relaxed">
                  Your vendor account is currently pending administrator
                  approval. Until an administrator reviews and approves your
                  registration, you will not be allowed to create or manage
                  products on the platform.
                </p>
              </div>
            )}

            {/* Seller Analytics Dashboard */}
            {isApproved && (
              <div className="space-y-6">
                <div className="border-b border-gray-200 pb-4">
                  <h2 className="text-xl font-extrabold text-gray-900">
                    Seller Analytics
                  </h2>
                  <p className="text-gray-500 text-sm mt-0.5">
                    Overview of your store performance.
                  </p>
                </div>

                {isSellerDashboardLoading ? (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <div
                        key={i}
                        className="h-28 bg-white border border-gray-200 rounded-2xl p-6"
                      ></div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div
                      onClick={() => router.push("/products")}
                      className="bg-white border border-gray-200 rounded-2xl p-6 flex items-center justify-between shadow-sm transition-all hover:scale-[1.02] hover:border-gray-300 hover:shadow-md duration-300 relative overflow-hidden group cursor-pointer"
                    >
                      <div className="space-y-2">
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                          Total Products
                        </p>
                        <p className="text-2xl font-extrabold text-gray-900 tracking-tight">
                          {analytics?.totalProducts ?? 0}
                        </p>
                      </div>
                      <div className="p-4 rounded-xl bg-teal-50 flex items-center justify-center">
                        <Package className="text-teal-600" size={24} />
                      </div>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-2xl p-6 flex items-center justify-between shadow-sm transition-all hover:scale-[1.02] duration-300 relative overflow-hidden group">
                      <div className="space-y-2">
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                          Total Products Sold
                        </p>
                        <p className="text-2xl font-extrabold text-gray-900 tracking-tight">
                          {analytics?.totalProductsSold ?? 0}
                        </p>
                      </div>
                      <div className="p-4 rounded-xl bg-green-50 flex items-center justify-center">
                        <DollarSign className="text-green-600" size={24} />
                      </div>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-2xl p-6 flex items-center justify-between shadow-sm transition-all hover:scale-[1.02] duration-300 relative overflow-hidden group">
                      <div className="space-y-2">
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                          Pending Orders
                        </p>
                        <p className="text-2xl font-extrabold text-gray-900 tracking-tight">
                          {analytics?.pendingProductOrderCount ?? 0}
                        </p>
                      </div>
                      <div className="p-4 rounded-xl bg-yellow-50 flex items-center justify-center relative">
                        {analytics?.pendingProductOrderCount > 0 && (
                          <span className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-500 rounded-full animate-ping" />
                        )}
                        <Clock className="text-yellow-600" size={24} />
                      </div>
                    </div>
                  </div>
                )}

                <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
                  <div className="p-6 border-b border-gray-150">
                    <h3 className="text-lg font-bold text-gray-900">
                      Pending Orders
                    </h3>
                    <p className="text-gray-500 text-xs mt-0.5">
                      Orders containing your products awaiting processing.
                    </p>
                  </div>
                  <CommonTable
                    columns={[
                      {
                        key: "orderDetails",
                        label: "Order Details",
                        className:
                          "px-6 py-4 text-xs font-extrabold text-gray-400 uppercase tracking-widest",
                      },
                      {
                        key: "customer",
                        label: "Customer",
                        className:
                          "px-6 py-4 text-xs font-extrabold text-gray-400 uppercase tracking-widest",
                      },
                      {
                        key: "products",
                        label: "Product(s)",
                        className:
                          "px-6 py-4 text-xs font-extrabold text-gray-400 uppercase tracking-widest",
                      },
                      {
                        key: "totalAmount",
                        label: "Total Amount",
                        className:
                          "px-6 py-4 text-xs font-extrabold text-gray-400 uppercase tracking-widest",
                      },
                    ]}
                    data={analytics?.pendingOrders ?? []}
                    isLoading={isSellerDashboardLoading}
                    loadingMessage="Loading pending orders..."
                    emptyMessage="No pending orders for your products."
                    emptySubMessage="Orders containing your products awaiting processing will appear here."
                    renderRow={(order: any) => (
                      <TableRow
                        key={order.id}
                        className="hover:bg-gray-50/50 transition-colors"
                      >
                        <TableCell className="px-6 py-4">
                          <span className="font-extrabold text-gray-900 text-xs">
                            #{order.id.slice(0, 8)}
                          </span>
                          <p className="text-[10px] text-gray-400 font-bold mt-0.5">
                            {new Date(order.createdAt).toLocaleDateString()}
                          </p>
                        </TableCell>
                        <TableCell className="px-6 py-4">
                          <p className="font-bold text-gray-800 text-sm">
                            {order.user?.name}
                          </p>
                          <p className="text-xs text-gray-400 mt-0.5">
                            {order.user?.email}
                          </p>
                        </TableCell>
                        <TableCell className="px-6 py-4 text-sm text-gray-500 max-w-xs">
                          <ul className="space-y-1">
                            {order.items?.map((item: any) => (
                              <li
                                key={item.id}
                                className="text-xs font-semibold text-gray-700"
                              >
                                {item.product?.title}{" "}
                                <span className="text-gray-400 font-bold">
                                  x {item.quantity}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </TableCell>
                        <TableCell className="px-6 py-4">
                          <p className="font-extrabold text-gray-900">
                            ${order.totalAmount?.toFixed(2)}
                          </p>
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-yellow-50 text-yellow-600 border border-yellow-100 uppercase tracking-wide mt-1">
                            {order.status}
                          </span>
                        </TableCell>
                      </TableRow>
                    )}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
