"use client";

import React, { useState } from "react";
import Sidebar from "@/components/sidebar";
import { useProductHook, Product } from "./hooks/use-product";
import { useCategoryHook } from "@/features/category/hooks/use-category";
import ProductFormModal from "./components/productFormModal";
import { useAuthStore } from "@/stores/use-auth-store";
import { useRouter } from "next/navigation";
import { Plus, Edit, Trash2, ShieldAlert, Loader2, Search } from "lucide-react";
import ConfirmDeleteDialog from "@/components/confirmDeleteDialog";
import { toast } from "sonner";
import { useUserManagementHook } from "@/features/user-management/hooks/user-management";
import TablePagination from "@/components/tablePagination";
import CommonTable from "@/components/commonTable";
import { TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  getProductColumns,
  ProductRowCells,
} from "./components/productColumns";

export default function ProductInventory() {
  const { user } = useAuthStore();
  const router = useRouter();
  const {
    useProductsQuery,
    createProduct,
    isCreating,
    updateProduct,
    isUpdating,
    deleteProduct,
    isDeleting,
  } = useProductHook();

  const { useCategoriesQuery } = useCategoryHook();
  const { data: categories = [] } = useCategoriesQuery({ limit: 10 });

  const { useVendorsQuery } = useUserManagementHook();
  const { data: vendorsData } = useVendorsQuery(
    { page: 1, limit: 10 },
    user?.role === "ADMIN",
  );
  const vendorsList = Array.isArray(vendorsData)
    ? vendorsData
    : (vendorsData as any)?.data || (vendorsData as any)?.data?.data || [];

  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [selectedCategoryId, setSelectedCategoryId] =
    useState("all-categories");

  const categoryIdParam =
    selectedCategoryId === "all-categories" ? "" : selectedCategoryId;

  const queryParams = {
    page,
    limit,
    ...(search.trim() ? { search: search.trim() } : {}),
    ...(categoryIdParam ? { categoryId: categoryIdParam } : {}),
    ...(user?.role === "SELLER" ? { sellerId: user.id } : {}),
  };

  const { data: apiResponse, isLoading } = useProductsQuery(queryParams);

  const productsList = apiResponse?.data ?? [];
  const metadata = apiResponse?.metadata || {};
  const totalCount = metadata.total ?? productsList.length;
  const totalPages =
    (metadata.totalPages ?? Math.ceil(totalCount / limit)) || 1;

  const handleSave = async (id: string | null, body: Partial<Product>) => {
    if (id) {
      await updateProduct({ id, body });
    } else {
      await createProduct(body);
    }
  };

  const handleDelete = async () => {
    if (deleteId) {
      try {
        await deleteProduct(deleteId);
        setDeleteId(null);
        toast.success("Product deleted successfully");
      } catch (err: any) {
        toast.error(err.message || "Failed to delete product");
      }
    }
  };

  // Restrict product creation: ONLY for approved Sellers (NOT Admins)
  const isApprovedVendor =
    user?.role === "SELLER" && user?.isApprovedVendor === true;
  const isAdmin = user?.role === "ADMIN";

  const columns = getProductColumns(isAdmin).map((col) => ({
    key: col.key,
    label: col.label,
    className: `px-6 py-4 text-xs font-extrabold text-gray-400 uppercase tracking-widest ${
      col.key === "actions" ? "text-right" : ""
    }`,
  }));

  return (
    <div className="w-full min-h-screen bg-gray-50/50 text-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <Sidebar />

          {/* Main content */}
          <main className="flex-1 space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-200 pb-6">
              <div>
                <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
                  Product Inventory
                </h1>
                <p className="text-gray-500 text-sm mt-1">
                  Configure and manage catalog item listings.
                </p>
              </div>
              {isApprovedVendor && (
                <button
                  onClick={() => {
                    setSelectedProduct(null);
                    setIsModalOpen(true);
                  }}
                  className="px-4 py-2.5 bg-black text-white hover:bg-gray-800 text-sm font-bold rounded-xl transition-all shadow-md flex items-center gap-2 cursor-pointer"
                >
                  <Plus size={16} /> Add Product
                </button>
              )}
            </div>

            {/* Warning for unapproved sellers */}
            {user?.role === "SELLER" && !user?.isApprovedVendor && (
              <div className="p-4 bg-amber-50 border-l-4 border-amber-500 text-amber-800 rounded-xl text-xs font-semibold">
                Your vendor account is pending approval. You cannot add or
                manage products until approved by an administrator.
              </div>
            )}

            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center bg-white p-4 rounded-2xl border border-gray-200 shadow-sm">
              <div className="relative flex-grow max-w-md">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <Search size={18} />
                </span>
                <Input
                  type="text"
                  placeholder="Search products..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent text-sm bg-gray-50/50"
                />
              </div>

              {/* Category Filter */}
              <div className="w-full sm:w-48">
                <Select
                  value={selectedCategoryId}
                  onValueChange={(val) => {
                    setSelectedCategoryId(val || "all-categories");
                    setPage(1);
                  }}
                >
                  <SelectTrigger className="w-full h-10 bg-white border border-gray-200 rounded-xl px-4 py-2 text-sm text-gray-850 font-bold focus:outline-none focus:ring-2 focus:ring-black cursor-pointer">
                    <SelectValue>
                      {selectedCategoryId === "all-categories"
                        ? "All Category"
                        : categories.find((c) => c.id === selectedCategoryId)
                            ?.name || "All Category"}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all-categories">All Category</SelectItem>
                    {categories.map((cat) => (
                      <SelectItem key={cat.id} value={cat.id}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* List Table */}
            <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
              <CommonTable
                columns={columns}
                data={productsList}
                isLoading={isLoading}
                loadingMessage="Loading products list..."
                emptyMessage="No products found"
                emptySubMessage="Add items or adjust search terms."
                renderRow={(item: any) => {
                  const isOwner =
                    user?.role === "ADMIN" || item.vendorId === user?.id;
                  return (
                    <TableRow
                      key={item.id}
                      className="hover:bg-gray-50/50 transition-colors"
                    >
                      <ProductRowCells
                        item={item}
                        isAdmin={isAdmin}
                        isOwner={isOwner}
                        categories={categories}
                        vendors={vendorsList}
                        onEdit={(prod) => {
                          setSelectedProduct(prod);
                          setIsModalOpen(true);
                        }}
                        onDelete={(id) => setDeleteId(id)}
                      />
                    </TableRow>
                  );
                }}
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
      <ProductFormModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedProduct(null);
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
        title="Delete Product"
        itemName={productsList.find((p: any) => p.id === deleteId)?.title || ""}
      />
    </div>
  );
}
