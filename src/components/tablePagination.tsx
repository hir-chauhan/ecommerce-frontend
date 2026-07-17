"use client";

import React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface TablePaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  limit?: number;
  onLimitChange?: (limit: number) => void;
}

export default function TablePagination({
  page,
  totalPages,
  onPageChange,
  limit = 10,
  onLimitChange,
}: TablePaginationProps) {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-4 border-t border-gray-150 bg-gray-50/50">
      <div className="flex items-center gap-4">
        <span className="text-xs font-semibold text-gray-500">
          Page {page} of {totalPages || 1}
        </span>
        {onLimitChange && (
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-gray-500">Show:</span>
            <Select
              value={limit.toString()}
              onValueChange={(val) => {
                onLimitChange(Number(val));
                onPageChange(1); // Reset to page 1 on limit change
              }}
            >
              <SelectTrigger className="w-16 h-8 bg-white border border-gray-200 rounded-lg px-2 text-xs font-bold focus:outline-none focus:ring-1 focus:ring-black cursor-pointer">
                <SelectValue placeholder={limit.toString()} />
              </SelectTrigger>
              <SelectContent>
                {[10, 20, 30, 40, 50].map((num) => (
                  <SelectItem key={num} value={num.toString()}>
                    {num}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => onPageChange(Math.max(1, page - 1))}
          disabled={page === 1}
          className="p-2 px-4 border text-xs font-bold rounded-xl hover:bg-gray-55 disabled:opacity-40 disabled:hover:bg-white transition-colors cursor-pointer text-gray-700 bg-white"
        >
          Previous
        </button>
        <button
          onClick={() => onPageChange(Math.min(totalPages, page + 1))}
          disabled={page >= totalPages}
          className="p-2 px-4 border text-xs font-bold rounded-xl hover:bg-gray-55 disabled:opacity-40 disabled:hover:bg-white transition-colors cursor-pointer text-gray-700 bg-white"
        >
          Next
        </button>
      </div>
    </div>
  );
}
