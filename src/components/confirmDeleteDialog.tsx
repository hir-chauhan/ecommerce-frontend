"use client";

import React, { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface ConfirmDeleteDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isDeleting: boolean;
  title: string;
  itemName: string;
}

export default function ConfirmDeleteDialog({
  isOpen,
  onClose,
  onConfirm,
  isDeleting,
  title,
  itemName,
}: ConfirmDeleteDialogProps) {
  const [confirmInput, setConfirmInput] = useState("");

  // Reset input when dialog opens/closes
  useEffect(() => {
    if (isOpen) {
      setConfirmInput("");
    }
  }, [isOpen]);

  const handleConfirm = () => {
    if (confirmInput === "delete") {
      onConfirm();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent showCloseButton={false} className="w-full max-w-md rounded-2xl shadow-2xl p-6 bg-white border border-gray-200 font-sans">
        <DialogHeader className="space-y-2">
          <DialogTitle className="text-lg font-extrabold text-gray-900 leading-none">
            {title}
          </DialogTitle>
          <DialogDescription className="text-gray-500 text-sm mt-1 leading-relaxed">
            Are you sure you want to delete <span className="font-bold text-gray-900">"{itemName}"</span>?{" "}
            <span className="block text-red-500 mt-1">This action is permanent and cannot be undone.</span>
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-2 py-4">
          <label className="block text-xs font-bold text-gray-700">
            Type <span className="text-red-600 font-extrabold">delete</span> to confirm:
          </label>
          <input
            type="text"
            value={confirmInput}
            onChange={(e) => setConfirmInput(e.target.value)}
            placeholder="Type 'delete' here..."
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent text-sm transition-all"
            disabled={isDeleting}
          />
        </div>

        <DialogFooter className="flex justify-end gap-3 pt-4 border-t border-gray-100">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-200 hover:bg-gray-50 text-gray-600 font-bold text-xs rounded-xl transition-all cursor-pointer"
            disabled={isDeleting}
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            disabled={confirmInput !== "delete" || isDeleting}
            className="px-5 py-2 bg-red-600 text-white hover:bg-red-700 disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed font-bold text-xs rounded-xl transition-all shadow-md cursor-pointer flex items-center gap-1.5"
          >
            {isDeleting ? (
              <>
                <Loader2 size={14} className="animate-spin" /> Deleting...
              </>
            ) : (
              "Confirm Delete"
            )}
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
