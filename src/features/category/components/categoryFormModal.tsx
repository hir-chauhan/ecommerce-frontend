"use client";

import React, { useState, useEffect } from "react";
import { Loader2, X } from "lucide-react";
import { Category } from "../hooks/use-category";
import { z } from "zod";

interface CategoryFormModalProps {
  category: Category | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (
    id: string | null,
    name: string,
    description: string,
  ) => Promise<void>;
  isSaving: boolean;
}

// Zod Schema for Category Validation
const categorySchema = z.object({
  name: z
    .string()
    .min(2, "Category name must be at least 2 characters long")
    .max(50, "Category name cannot exceed 50 characters")
    .trim(),
  description: z
    .string()
    .max(200, "Description cannot exceed 200 characters")
    .trim()
    .optional()
    .or(z.literal("")),
});

export default function CategoryFormModal({
  category,
  isOpen,
  onClose,
  onSave,
  isSaving,
}: CategoryFormModalProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    if (category) {
      setName(category.name);
      setDescription(category.description || "");
    } else {
      setName("");
      setDescription("");
    }
    setErrors({});
    setSubmitError("");
  }, [category, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setSubmitError("");

    // Perform Zod Validation
    const validation = categorySchema.safeParse({ name, description });

    if (!validation.success) {
      const fieldErrors: Record<string, string> = {};
      validation.error.issues.forEach((issue) => {
        const path = issue.path[0];
        if (path !== undefined) {
          fieldErrors[String(path)] = issue.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    try {
      await onSave(
        category ? category.id : null,
        validation.data.name,
        validation.data.description || "",
      );
      onClose();
    } catch (err: any) {
      setSubmitError(err.message || "Failed to save category");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm px-4">
      <div className="bg-white border border-gray-200 w-full max-w-md rounded-2xl shadow-2xl p-6 relative space-y-6">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 p-1.5 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-black cursor-pointer"
        >
          <X size={20} />
        </button>

        <div>
          <h2 className="text-xl font-extrabold text-gray-900">
            {category ? "Modify Category" : "Create Category"}
          </h2>
          <p className="text-gray-400 text-xs mt-1">
            Specify catalog classification group details.
          </p>
        </div>

        {submitError && (
          <div className="p-3 bg-red-50 border-l-4 border-red-500 text-red-700 text-xs font-semibold rounded-lg">
            {submitError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-extrabold text-gray-700 uppercase tracking-wider mb-2">
              Category Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Home Appliances"
              className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 focus:border-transparent ${
                errors.name
                  ? "border-red-300 focus:ring-red-500"
                  : "border-gray-200 focus:ring-black"
              }`}
              disabled={isSaving}
            />
            {errors.name && (
              <p className="mt-1.5 text-xs text-red-500 font-semibold pl-1">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-extrabold text-gray-700 uppercase tracking-wider mb-2">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide a brief description of the category..."
              className={`w-full px-4 py-2.5 rounded-xl border text-sm h-24 resize-none transition-all focus:outline-none focus:ring-2 focus:border-transparent ${
                errors.description
                  ? "border-red-300 focus:ring-red-500"
                  : "border-gray-200 focus:ring-black"
              }`}
              disabled={isSaving}
            />
            {errors.description && (
              <p className="mt-1.5 text-xs text-red-500 font-semibold pl-1">
                {errors.description}
              </p>
            )}
          </div>

          <div className="flex gap-3 justify-end pt-4 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 border border-gray-200 hover:bg-gray-50 text-gray-600 font-bold text-sm rounded-xl transition-colors cursor-pointer"
              disabled={isSaving}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 bg-black text-white hover:bg-gray-800 font-bold text-sm rounded-xl transition-all shadow-md flex items-center gap-2 cursor-pointer disabled:opacity-50"
              disabled={isSaving}
            >
              {isSaving ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Saving...
                </>
              ) : (
                "Save Category"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
