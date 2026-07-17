"use client";

import React from "react";
import { UserProfile, VendorSalesStats } from "../types";
import { Edit, Trash2, ShieldAlert } from "lucide-react";
import TablePagination from "@/components/tablePagination";
import CommonTable from "@/components/commonTable";
import { TableRow, TableCell } from "@/components/ui/table";

interface UserListProps {
  type: "users" | "vendors" | "sales";
  data: any[];
  onEdit?: (user: UserProfile) => void;
  onDelete?: (id: string) => void;
  onApprove?: (id: string) => void;
  onReject?: (id: string) => void;
  isLoading: boolean;
  page?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  limit?: number;
  onLimitChange?: (limit: number) => void;
}

export default function UserList({
  type,
  data,
  onEdit,
  onDelete,
  onApprove,
  onReject,
  isLoading,
  page = 1,
  totalPages = 1,
  onPageChange,
  limit,
  onLimitChange,
}: UserListProps) {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-gray-200 shadow-sm">
        <div className="w-10 h-10 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-gray-500 font-medium text-sm">
          Loading directory data...
        </p>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="text-center py-20 bg-white rounded-2xl border border-gray-200 shadow-sm">
        <ShieldAlert size={48} className="text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-bold text-gray-800">No records found</h3>
        <p className="text-gray-500 text-sm mt-1">
          There are no records matching your query.
        </p>
      </div>
    );
  }

  const columns = [
    {
      key: "name",
      label: "Name",
      className:
        "px-6 py-4 text-xs font-extrabold text-gray-400 uppercase tracking-widest",
    },
    {
      key: "email",
      label: "Email",
      className:
        "px-6 py-4 text-xs font-extrabold text-gray-400 uppercase tracking-widest",
    },
  ];

  if (type === "sales") {
    columns.push(
      {
        key: "totalProducts",
        label: "Total Products",
        className:
          "px-6 py-4 text-xs font-extrabold text-gray-400 uppercase tracking-widest",
      },
      {
        key: "totalSales",
        label: "Total Sales",
        className:
          "px-6 py-4 text-xs font-extrabold text-gray-400 uppercase tracking-widest",
      },
      {
        key: "totalRevenue",
        label: "Total Revenue",
        className:
          "px-6 py-4 text-xs font-extrabold text-gray-400 uppercase tracking-widest",
      },
    );
  } else {
    columns.push(
      {
        key: "role",
        label: "Role",
        className:
          "px-6 py-4 text-xs font-extrabold text-gray-400 uppercase tracking-widest",
      }
    );

    if (type === "vendors") {
      columns.push({
        key: "status",
        label: "Status",
        className:
          "px-6 py-4 text-xs font-extrabold text-gray-400 uppercase tracking-widest",
      });
    }

    columns.push({
      key: "actions",
      label: "Actions",
      className:
        "px-6 py-4 text-xs font-extrabold text-gray-400 uppercase tracking-widest text-right",
    });
  }

  return (
    <div className="overflow-x-auto bg-white rounded-2xl border border-gray-200 shadow-sm">
      <CommonTable
        columns={columns}
        data={data}
        isLoading={isLoading}
        loadingMessage="Loading directory data..."
        emptyMessage="No records found"
        emptySubMessage="There are no records matching your query."
        renderRow={(item: any) => (
          <TableRow
            key={item.id}
            className="hover:bg-gray-50/30 transition-colors"
          >
            <TableCell className="px-6 py-4">
              <p className="font-extrabold text-gray-955">{item.name}</p>
            </TableCell>
            <TableCell className="px-6 py-4">
              <p className="text-sm font-semibold text-gray-600">
                {item.email}
              </p>
            </TableCell>
            {type === "sales" ? (
              <>
                <TableCell className="px-6 py-4 text-sm text-gray-700 font-bold">
                  {item.totalProductsCount ?? 0}
                </TableCell>
                <TableCell className="px-6 py-4 text-sm text-gray-700 font-bold">
                  {item.totalSalesCount ?? 0}
                </TableCell>
                <TableCell className="px-6 py-4 text-sm font-extrabold text-blue-600">
                  ${(item.totalSalesRevenue ?? 0).toLocaleString()}
                </TableCell>
              </>
            ) : (
              <>
                <TableCell className="px-6 py-4">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${
                      item.role === "ADMIN"
                        ? "bg-purple-50 text-purple-700 border-purple-100"
                        : item.role === "SELLER"
                          ? "bg-blue-50 text-blue-700 border-blue-100"
                          : "bg-gray-50 text-gray-700 border-gray-100"
                    }`}
                  >
                    {item.role}
                  </span>
                </TableCell>
                {type === "vendors" && (
                  <TableCell className="px-6 py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${
                        item.isApprovedVendor
                          ? "bg-green-50 text-green-700 border-green-100"
                          : "bg-yellow-50 text-yellow-700 border-yellow-100"
                      }`}
                    >
                      {item.isApprovedVendor ? "Approved" : "Pending Approval"}
                    </span>
                  </TableCell>
                )}
                <TableCell className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    {type === "vendors" &&
                      !item.isApprovedVendor &&
                      onApprove && (
                        <button
                          onClick={() => onApprove(item.id)}
                          className="px-3 py-1 bg-green-50 text-green-700 hover:bg-green-100 border border-green-200 rounded-lg text-xs font-bold transition-all cursor-pointer shadow-sm"
                        >
                          Approve
                        </button>
                      )}
                    {type === "vendors" &&
                      item.isApprovedVendor &&
                      onReject && (
                        <button
                          onClick={() => onReject(item.id)}
                          className="px-3 py-1 bg-red-50 text-red-700 hover:bg-red-100 border border-red-200 rounded-lg text-xs font-bold transition-all cursor-pointer shadow-sm"
                        >
                          Reject
                        </button>
                      )}

                    {type === "users" && onEdit && (
                      <button
                        onClick={() => onEdit(item)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg border border-transparent transition-all cursor-pointer"
                        title="Edit User"
                      >
                        <Edit size={18} />
                      </button>
                    )}
                    {type === "users" && onDelete && (
                      <button
                        onClick={() => onDelete(item.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg border border-transparent transition-all cursor-pointer"
                        title="Delete User"
                      >
                        <Trash2 size={18} />
                      </button>
                    )}
                  </div>
                </TableCell>
              </>
            )}
          </TableRow>
        )}
      />
      {totalPages >= 1 && onPageChange && (
        <TablePagination
          page={page}
          totalPages={totalPages}
          onPageChange={onPageChange}
          limit={limit}
          onLimitChange={onLimitChange}
        />
      )}
    </div>
  );
}
