"use client";

import React from "react";
import { Edit, Trash2 } from "lucide-react";

import Link from "next/link";
import { TableCell } from "@/components/ui/table";

export interface ProductColumn {
  key: string;
  label: string;
}

export const getProductColumns = (isAdmin: boolean): ProductColumn[] => {
  const cols = [
    { key: "details", label: "Product Details" },
    { key: "price", label: "Price" },
    { key: "discountPrice", label: "Discount Price" },
    { key: "category", label: "Category" },
  ];

  if (isAdmin) {
    cols.push({ key: "vendor", label: "Seller" });
  }

  cols.push({ key: "actions", label: "Actions" });
  return cols;
};

interface ProductRowCellsProps {
  item: any;
  isAdmin: boolean;
  isOwner: boolean;
  categories?: any[];
  vendors?: any[];
  onEdit: (product: any) => void;
  onDelete: (id: string) => void;
}

export function ProductRowCells({
  item,
  isAdmin,
  isOwner,
  categories = [],
  vendors = [],
  onEdit,
  onDelete,
}: ProductRowCellsProps) {
  // Resolve category name from category API mapping
  const matchedCategory = categories.find((cat: any) => cat.id === item.categoryId);
  const displayCategory = matchedCategory ? matchedCategory.name : (item.category?.name || "Uncategorized");

  // Resolve seller/vendor name from users/vendors/list API mapping
  const sellerId = item.sellerId || item.vendorId;
  const matchedVendor = vendors.find((v: any) => v.id === sellerId);
  const displayVendorName = matchedVendor ? matchedVendor.name : (item.vendor?.name || "Platform Admin");
  const displayVendorEmail = matchedVendor ? matchedVendor.email : (item.vendor?.email || "");

  // Show actions if owner OR if we are on the seller dashboard (non-admin)
  const canModify = isOwner || !isAdmin;

  return (
    <>
      {/* Details */}
      <TableCell className="px-6 py-4">
        <Link href={`/product/${item.id}?from=dashboard`} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          {item.image && (
            <img
              src={item.image}
              alt={item.title}
              className="w-12 h-12 object-cover rounded-lg border border-gray-100 shrink-0"
            />
          )}
          <div className="truncate max-w-[250px]">
            <p className="font-extrabold text-gray-900 truncate hover:text-black transition-colors">{item.title}</p>
            <p className="text-xs text-gray-400 truncate mt-0.5">{item.description}</p>
          </div>
        </Link>
      </TableCell>

      {/* Price */}
      <TableCell className="px-6 py-4">
        <p className="font-extrabold text-gray-900">${item.price ? Number(item.price).toFixed(2) : "0.00"}</p>
      </TableCell>

      {/* Discount Price */}
      <TableCell className="px-6 py-4">
        <p className="font-bold text-red-500">
          {item.discountPrice ? `$${Number(item.discountPrice).toFixed(2)}` : "-"}
        </p>
      </TableCell>

      {/* Category */}
      <TableCell className="px-6 py-4 text-sm text-gray-500 font-bold">
        {displayCategory}
      </TableCell>

      {/* Vendor (Only for Admin) */}
      {isAdmin && (
        <TableCell className="px-6 py-4">
          {displayVendorEmail ? (
            <div>
              <p className="font-bold text-gray-800 text-xs">{displayVendorName}</p>
              <p className="text-[10px] text-gray-400 mt-0.5">{displayVendorEmail}</p>
            </div>
          ) : (
            <span className="text-xs text-gray-400 font-medium italic">
              {displayVendorName}
            </span>
          )}
        </TableCell>
      )}

      {/* Actions */}
      <TableCell className="px-6 py-4 text-right">
        {canModify && (
          <div className="flex justify-end gap-2">
            <button
              onClick={() => onEdit(item)}
              className="p-2 text-blue-600 hover:bg-blue-50 border border-transparent rounded-lg transition-all cursor-pointer"
              title="Edit Product"
            >
              <Edit size={16} />
            </button>
            <button
              onClick={() => onDelete(item.id)}
              className="p-2 text-red-600 hover:bg-red-50 border border-transparent rounded-lg transition-all cursor-pointer"
              title="Delete Product"
            >
              <Trash2 size={16} />
            </button>
          </div>
        )}
      </TableCell>
    </>
  );
}
