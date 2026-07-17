"use client";

import React from "react";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
} from "@/components/ui/table";
import { Loader2, ShieldAlert } from "lucide-react";

export interface TableColumn {
  key: string;
  label: string;
  className?: string;
}

interface CommonTableProps<T> {
  columns: TableColumn[];
  data: T[];
  renderRow: (item: T, index: number) => React.ReactNode;
  isLoading?: boolean;
  loadingMessage?: string;
  emptyMessage?: string;
  emptySubMessage?: string;
}

export default function CommonTable<T>({
  columns,
  data,
  renderRow,
  isLoading = false,
  loadingMessage = "Loading data list...",
  emptyMessage = "No records found",
  emptySubMessage = "There are no records matching your query.",
}: CommonTableProps<T>) {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-gray-200 shadow-sm">
        <Loader2 size={32} className="animate-spin text-gray-400" />
        <p className="mt-4 text-gray-500 font-medium text-sm">{loadingMessage}</p>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="text-center py-20 bg-white  border border-gray-200 shadow-sm">
        <ShieldAlert size={48} className="text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-bold text-gray-800">{emptyMessage}</h3>
        <p className="text-gray-500 text-sm mt-1">{emptySubMessage}</p>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-top-2xl shadow-sm overflow-hidden overflow-x-auto">
      <Table className="w-full text-left border-collapse">
        <TableHeader>
          <TableRow className="bg-gray-50 border-b border-gray-200">
            {columns.map((col) => (
              <TableHead key={col.key} className={col.className}>
                {col.label}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody className="divide-y divide-gray-150">
          {data.map((item, index) => renderRow(item, index))}
        </TableBody>
      </Table>
    </div>
  );
}
