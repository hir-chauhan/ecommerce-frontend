"use client";

import { useState } from "react";
import { useProductHook } from "@/features/products/hooks/use-product";
import { useCategoryHook } from "@/features/category/hooks/use-category";
import ProductCard from "@/features/products/components/productCard";
import Filters from "@/features/products/components/filters";
import Pagination from "@/features/products/components/pagination";
import { Loader2 } from "lucide-react";

export default function Home() {
  const { useProductsQuery } = useProductHook();
  const { useCategoriesQuery } = useCategoryHook();

  const [page, setPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortBy, setSortBy] = useState("Default");
  const [search, setSearch] = useState("");
  const LIMIT = 8;

  // Fetch categories list using React Query
  const { data: categories = [], isLoading: isLoadingCategories } =
    useCategoriesQuery();

  // Prepare parameters for React Query fetching
  const params: Record<string, any> = {
    page,
    limit: LIMIT,
  };

  if (selectedCategory) {
    params.categoryId = selectedCategory;
  }

  if (sortBy !== "default") {
    params.sortBy = sortBy;
  }

  if (search.trim()) {
    params.search = search.trim();
  }

  // Fetch products list using React Query
  const { data: productsData, isLoading: isLoadingProducts } =
    useProductsQuery(params);
  const products = productsData?.data || [];
  const metadata = productsData?.metadata || {};
  const totalPages =
    metadata.totalPages || Math.ceil((products.length || 0) / LIMIT) || 1;

  return (
    <main className="min-h-screen bg-gray-50/50 pb-20">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="top-[72px] z-40 mb-8 bg-gray-50/80 backdrop-blur-md pt-2 pb-4">
          <Filters
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={(cat) => {
              setSelectedCategory(cat);
              setPage(1);
            }}
            sortBy={sortBy}
            onSortChange={(sort) => {
              setSortBy(sort);
              setPage(1);
            }}
            search={search}
            onSearchChange={(s) => {
              setSearch(s);
              setPage(1);
            }}
          />
        </div>

        {isLoadingProducts || isLoadingCategories ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 size={32} className="animate-spin text-gray-400" />
            <p className="mt-4 text-gray-500 font-medium text-sm">
              Loading products...
            </p>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 font-medium">No products found.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((p: any) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>

            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </>
        )}
      </div>
    </main>
  );
}
