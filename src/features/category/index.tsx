"use client";

import React, { useState } from "react";
import { useCategoryHook, Category } from "./hooks/use-category";
import CategoryFormModal from "./components/categoryFormModal";
import { Plus, Edit, Trash2, ShieldAlert, Loader2 } from "lucide-react";
import ConfirmDeleteDialog from "@/components/confirmDeleteDialog";
import { toast } from "sonner";
import TablePagination from "@/components/tablePagination";
import CommonTable from "@/components/commonTable";
import { TableRow, TableCell } from "@/components/ui/table";
import Sidebar from "@/components/sidebar";

export default function CategoryManager() {
  const {
    useCategoriesQuery,
    createCategory,
    isCreating,
    updateCategory,
    isUpdating,
    deleteCategory,
    isDeleting,
  } = useCategoryHook();

  const { data: categories = [], isLoading } = useCategoriesQuery();

  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null,
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const totalPages = Math.ceil(categories.length / limit) || 1;
  const paginatedCategories = categories.slice(
    (page - 1) * limit,
    page * limit,
  );

  const columns = [
    {
      key: "name",
      label: "Category Name",
      className:
        "px-6 py-4 text-xs font-extrabold text-gray-400 uppercase tracking-widest",
    },
    {
      key: "description",
      label: "Description",
      className:
        "px-6 py-4 text-xs font-extrabold text-gray-400 uppercase tracking-widest",
    },
    {
      key: "actions",
      label: "Actions",
      className:
        "px-6 py-4 text-xs font-extrabold text-gray-400 uppercase tracking-widest text-right",
    },
  ];

  const handleSave = async (
    id: string | null,
    name: string,
    description: string,
  ) => {
    if (id) {
      await updateCategory({ id, name, description });
    } else {
      await createCategory({ name, description });
    }
  };

  const handleDelete = async () => {
    if (deleteId) {
      try {
        await deleteCategory(deleteId);
        setDeleteId(null);
        toast.success("Category deleted successfully");
      } catch (err: any) {
        toast.error(err.message || "Failed to delete category");
      }
    }
  };

  return (
    <div className="w-full min-h-screen bg-gray-50/50 text-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <Sidebar />

          {/* Main content pane */}
          <main className="flex-1 space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-200 pb-6">
              <div>
                <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
                  Category Management
                </h1>
                <p className="text-gray-500 text-sm mt-1">
                  Configure product categories and catalog groupings.
                </p>
              </div>
              <button
                onClick={() => {
                  setSelectedCategory(null);
                  setIsModalOpen(true);
                }}
                className="px-4 py-2.5 bg-black text-white hover:bg-gray-800 text-sm font-bold rounded-xl transition-all shadow-md flex items-center gap-2 cursor-pointer"
              >
                <Plus size={16} /> Add Category
              </button>
            </div>

            {/* List */}
            <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
              <CommonTable
                columns={columns}
                data={paginatedCategories}
                isLoading={isLoading}
                loadingMessage="Loading categories..."
                emptyMessage="No categories found"
                emptySubMessage="Add a new category to populate the store catalog."
                renderRow={(item: any) => (
                  <TableRow
                    key={item.id}
                    className="hover:bg-gray-50/50 transition-colors"
                  >
                    <TableCell className="px-6 py-4">
                      <p className="font-extrabold text-gray-900">
                        {item.name}
                      </p>
                    </TableCell>
                    <TableCell className="px-6 py-4">
                      <p className="text-sm text-gray-500 font-medium max-w-xs truncate">
                        {item.description || "—"}
                      </p>
                    </TableCell>
                    <TableCell className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => {
                            setSelectedCategory(item);
                            setIsModalOpen(true);
                          }}
                          className="p-2 text-blue-600 hover:bg-blue-50 border border-transparent rounded-lg transition-all cursor-pointer"
                          title="Edit Category"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => setDeleteId(item.id)}
                          className="p-2 text-red-600 hover:bg-red-50 border border-transparent rounded-lg transition-all cursor-pointer"
                          title="Delete Category"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              />
              {totalPages >= 1 && (
                <TablePagination
                  page={page}
                  totalPages={totalPages}
                  onPageChange={setPage}
                  limit={limit}
                  onLimitChange={setLimit}
                />
              )}
            </div>
          </main>
        </div>
      </div>

      {/* Form Modal */}
      <CategoryFormModal
        category={selectedCategory}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedCategory(null);
        }}
        onSave={handleSave}
        isSaving={isCreating || isUpdating}
      />

      {/* Delete Dialog */}
      <ConfirmDeleteDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        isDeleting={isDeleting}
        title="Delete Category"
        itemName={categories.find((c) => c.id === deleteId)?.name || ""}
      />
    </div>
  );
}
