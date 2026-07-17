"use client";

import React, { useState, useEffect } from "react";
import { UserProfile, UpdateUserDto } from "../types";
import { X, Loader2 } from "lucide-react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface UserFormModalProps {
  user: UserProfile | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (id: string, body: UpdateUserDto) => Promise<any>;
  isSaving: boolean;
}

export default function UserFormModal({
  user,
  isOpen,
  onClose,
  onSave,
  isSaving,
}: UserFormModalProps) {
  const [name, setName] = useState("");
  const [role, setRole] = useState<"USER" | "SELLER" | "ADMIN">("USER");
  const [status, setStatus] = useState<"ACTIVE" | "BLOCKED">("ACTIVE");
  const [nameError, setNameError] = useState("");
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    if (user) {
      setName(user.name);
      setRole(user.role);
      setStatus(user.status);
      setNameError("");
      setSubmitError("");
    }
  }, [user]);

  if (!isOpen || !user) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setNameError("");
    setSubmitError("");

    if (!name.trim()) {
      setNameError("Name field is required");
      return;
    }

    try {
      await onSave(user.id, { name, role, status });
      onClose();
    } catch (err: any) {
      setSubmitError(err.message || "Failed to update user");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-md bg-white rounded-2xl border border-gray-100 shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/50">
          <h3 className="font-extrabold text-gray-900 text-lg">Edit User Details</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-lg hover:bg-gray-100 cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {submitError && (
            <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-lg text-sm font-medium">
              {submitError}
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 focus:border-transparent ${
                nameError
                  ? "border-red-300 focus:ring-red-500"
                  : "border-gray-200 focus:ring-black"
              }`}
              placeholder="Full Name"
              disabled={isSaving}
            />
            {nameError && (
              <p className="mt-1.5 text-xs text-red-500 font-semibold pl-1">
                {nameError}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Role</label>
            <Select
              value={role}
              onValueChange={(val: any) => setRole(val)}
              disabled={isSaving}
            >
              <SelectTrigger className="w-full h-11 bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-black cursor-pointer">
                <SelectValue placeholder="Select role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="USER">User (Buyer)</SelectItem>
                <SelectItem value="SELLER">Seller (Vendor)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Footer Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-200 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 active:bg-gray-100 transition-colors cursor-pointer"
              disabled={isSaving}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-black text-white font-bold rounded-xl hover:bg-gray-800 active:bg-black transition-all flex items-center gap-2 cursor-pointer shadow-md disabled:opacity-50"
              disabled={isSaving}
            >
              {isSaving ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Saving...
                </>
              ) : (
                "Save Changes"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
