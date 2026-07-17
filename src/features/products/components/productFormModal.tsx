"use client";

import React, { useState, useEffect } from "react";
import { Loader2, X, Upload } from "lucide-react";
import { Product } from "../hooks/use-product";
import { useCategoryHook } from "@/features/category/hooks/use-category";
import { z } from "zod";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  preventNegativeKey,
  preventNegativePaste,
  sanitizePositiveNumber,
} from "@/utils/index";

interface ProductFormModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (id: string | null, body: Partial<Product>) => Promise<void>;
  isSaving: boolean;
}

// Zod Schema for Product Validation
const productSchema = z
  .object({
    title: z.string().min(3, "Title must be at least 3 characters long").trim(),
    description: z
      .string()
      .min(10, "Description must be at least 10 characters long")
      .trim(),
    price: z.preprocess(
      (val) =>
        val === "" || val === undefined || val === null
          ? undefined
          : Number(val),
      z
        .number({ message: "Price is required and must be a number" })
        .positive("Price must be a positive number"),
    ),
    discountPrice: z.preprocess(
      (val) =>
        val === "" || val === undefined || val === null
          ? undefined
          : Number(val),
      z
        .number({ message: "Discount price must be a number" })
        .positive("Discount price must be a positive number")
        .optional(),
    ),
    image: z.string().min(1, "Please upload a product image"),
    categoryId: z.string().min(1, "Please select a product category"),
  })
  .refine(
    (data) => {
      if (data.discountPrice && data.discountPrice >= data.price) {
        return false;
      }
      return true;
    },
    {
      message: "Discount price must be less than regular price",
      path: ["discountPrice"],
    },
  );

export default function ProductFormModal({
  product,
  isOpen,
  onClose,
  onSave,
  isSaving,
}: ProductFormModalProps) {
  const { useCategoriesQuery } = useCategoryHook();
  const { data: categories = [] } = useCategoriesQuery({ page: 1, limit: 10 });

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [discountPrice, setDiscountPrice] = useState("");
  const [image, setImage] = useState("");
  const [imageFileName, setImageFileName] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    if (product) {
      setTitle(product.title);
      setDescription(product.description);
      setPrice(product.price.toString());
      setDiscountPrice(product.discountPrice?.toString() || "");
      setImage(product.image);
      setImageFileName("current-image.png");
      setCategoryId(product.categoryId);
    } else {
      setTitle("");
      setDescription("");
      setPrice("");
      setDiscountPrice("");
      setImage("");
      setImageFileName("");
      setCategoryId("");
    }
    setErrors({});
    setSubmitError("");
  }, [product, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setSubmitError("");

    // Perform Zod Validation
    const validation = productSchema.safeParse({
      title,
      description,
      price,
      discountPrice: discountPrice || undefined,
      image,
      categoryId,
    });

    if (!validation.success) {
      const fieldErrors: Record<string, string> = {};
      validation.error.issues.forEach((issue) => {
        const path = issue.path.join(".");
        fieldErrors[path] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }

    try {
      await onSave(product ? product.id : null, validation.data);
      onClose();
    } catch (err: any) {
      setSubmitError(err.message || "Failed to save product");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm px-4">
      <div className="bg-white border border-gray-200 w-full max-w-lg rounded-2xl shadow-2xl p-6 relative space-y-5 max-h-[90vh] overflow-y-auto font-sans">
        <button
          onClick={onClose}
          type="button"
          className="absolute right-4 top-4 p-1.5 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-black cursor-pointer"
        >
          <X size={20} />
        </button>

        <div>
          <h2 className="text-xl font-extrabold text-gray-900">
            {product ? "Edit Product" : "Add Product"}
          </h2>
        </div>

        {submitError && (
          <div className="p-3 bg-red-50 border-l-4 border-red-500 text-red-700 text-xs font-semibold rounded-lg">
            {submitError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-extrabold text-gray-700 uppercase tracking-wider mb-1.5">
              Product Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Wireless Noise Cancelling Headphones"
              className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 focus:border-transparent ${
                errors.title
                  ? "border-red-300 focus:ring-red-500"
                  : "border-gray-200 focus:ring-black"
              }`}
              disabled={isSaving}
            />
            {errors.title && (
              <p className="mt-1.5 text-xs text-red-500 font-semibold pl-1">
                {errors.title}
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-extrabold text-gray-700 uppercase tracking-wider mb-1.5">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detail specs and key product benefits..."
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

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-extrabold text-gray-700 uppercase tracking-wider mb-1.5">
                Regular Price ($) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={price}
                onKeyDown={preventNegativeKey}
                onPaste={preventNegativePaste}
                onChange={(e) =>
                  setPrice(sanitizePositiveNumber(e.target.value))
                }
                placeholder="99.99"
                className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 focus:border-transparent ${
                  errors.price
                    ? "border-red-300 focus:ring-red-500"
                    : "border-gray-200 focus:ring-black"
                }`}
                disabled={isSaving}
              />
              {errors.price && (
                <p className="mt-1.5 text-xs text-red-500 font-semibold pl-1">
                  {errors.price}
                </p>
              )}
            </div>
            <div>
              <label className="block text-xs font-extrabold text-gray-700 uppercase tracking-wider mb-1.5">
                Discount Price ($)
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={discountPrice}
                onKeyDown={preventNegativeKey}
                onPaste={preventNegativePaste}
                onChange={(e) =>
                  setDiscountPrice(sanitizePositiveNumber(e.target.value))
                }
                placeholder="79.99"
                className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 focus:border-transparent ${
                  errors.discountPrice
                    ? "border-red-300 focus:ring-red-500"
                    : "border-gray-200 focus:ring-black"
                }`}
                disabled={isSaving}
              />
              {errors.discountPrice && (
                <p className="mt-1.5 text-xs text-red-500 font-semibold pl-1">
                  {errors.discountPrice}
                </p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-xs font-extrabold text-gray-700 uppercase tracking-wider mb-1.5">
              Product Image <span className="text-red-500">*</span>
            </label>
            <div className="flex flex-col gap-2">
              <div
                className={`relative flex items-center justify-center border-2 border-dashed rounded-xl p-4 bg-gray-50/50 cursor-pointer transition-all ${
                  errors.image
                    ? "border-red-300 hover:border-red-400"
                    : "border-gray-200 hover:border-gray-400"
                }`}
              >
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      setImageFileName(file.name);
                      const reader = new FileReader();
                      reader.onloadend = () => {
                        setImage(reader.result as string);
                        // Clear error once updated
                        setErrors((prev) => ({ ...prev, image: "" }));
                      };
                      reader.readAsDataURL(file);
                    }
                  }}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                  disabled={isSaving}
                />
                <div className="flex flex-col items-center gap-1.5 text-center">
                  <Upload size={20} className="text-gray-400" />
                  <span className="text-xs font-bold text-gray-600">
                    Click to upload file
                  </span>
                  <span className="text-[10px] text-gray-400">
                    Supported formats: JPG, PNG, GIF
                  </span>
                </div>
              </div>
              {errors.image && (
                <p className="text-xs text-red-500 font-semibold pl-1">
                  {errors.image}
                </p>
              )}
              {image && (
                <div className="flex items-center gap-2 mt-1 bg-gray-50 border border-gray-150 p-2 rounded-xl">
                  <img
                    src={image}
                    className="w-10 h-10 object-cover rounded-lg border border-gray-200 shrink-0"
                  />
                  <span className="text-xs text-gray-600 font-extrabold truncate max-w-[200px]">
                    {imageFileName || "Uploaded image"}
                  </span>
                </div>
              )}
            </div>
          </div>

          <div>
            <label className="block text-xs font-extrabold text-gray-700 uppercase tracking-wider mb-1.5">
              Catalog Category <span className="text-red-500">*</span>
            </label>
            <Select
              value={categoryId}
              onValueChange={(val) => {
                setCategoryId(val || "");
                setErrors((prev) => ({ ...prev, categoryId: "" }));
              }}
              disabled={isSaving}
            >
              <SelectTrigger
                className={`w-full h-10 bg-white border rounded-xl px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 ${
                  errors.categoryId
                    ? "border-red-300 focus:ring-red-500"
                    : "border-gray-200 focus:ring-black"
                }`}
              >
                <SelectValue placeholder="Select Category">
                  {categories.find((cat) => cat.id === categoryId)?.name ||
                    (categoryId ? "Loading..." : "Select Category")}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat.id} value={cat.id}>
                    {cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.categoryId && (
              <p className="mt-1.5 text-xs text-red-500 font-semibold pl-1">
                {errors.categoryId}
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
                "Save Product"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
