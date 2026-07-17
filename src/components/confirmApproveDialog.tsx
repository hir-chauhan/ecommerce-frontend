"use client";

import React from "react";
import { Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface ConfirmApproveDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isApproving: boolean;
  itemName: string;
  action: "approve" | "reject";
}

export default function ConfirmApproveDialog({
  isOpen,
  onClose,
  onConfirm,
  isApproving,
  itemName,
  action,
}: ConfirmApproveDialogProps) {
  const isApprove = action === "approve";

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent showCloseButton={false} className="w-full max-w-md rounded-2xl shadow-2xl p-6 bg-white border border-gray-200 font-sans">
        <DialogHeader className="space-y-2">
          <DialogTitle className="text-lg font-extrabold text-gray-900 leading-none">
            {isApprove ? "Approve Vendor" : "Reject Vendor"}
          </DialogTitle>
          <DialogDescription className="text-gray-500 text-sm mt-1 leading-relaxed">
            Are you sure you want to {isApprove ? "approve" : "reject"}{" "}
            <span className="font-bold text-gray-900">"{itemName}"</span> as a registered Seller/Vendor?
            <span className={`block mt-1 font-semibold ${isApprove ? "text-emerald-600" : "text-red-500"}`}>
              {isApprove
                ? "This user will be permitted to list and sell products on the platform."
                : "This user will be restricted from listing or selling products on the platform."}
            </span>
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="flex justify-end gap-3 pt-6 border-t border-gray-100">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-200 hover:bg-gray-50 text-gray-600 font-bold text-xs rounded-xl transition-all cursor-pointer"
            disabled={isApproving}
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={isApproving}
            className={`px-5 py-2 text-white disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed font-bold text-xs rounded-xl transition-all shadow-md cursor-pointer flex items-center gap-1.5 ${
              isApprove
                ? "bg-green-600 hover:bg-green-700"
                : "bg-red-600 hover:bg-red-700"
            }`}
          >
            {isApproving ? (
              <>
                <Loader2 size={14} className="animate-spin" />{" "}
                {isApprove ? "Approving..." : "Rejecting..."}
              </>
            ) : isApprove ? (
              "Confirm Approve"
            ) : (
              "Confirm Reject"
            )}
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
