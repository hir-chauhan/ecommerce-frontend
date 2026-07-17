import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import instance from "@/config/instance/instance";
import { ENDPOINTS } from "@/config/api/endpoints";

export interface Category {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export const useCategoryHook = () => {
  const queryClient = useQueryClient();

  // 1. Fetch all categories
  const useCategoriesQuery = (params?: { page?: number; limit?: number }) => {
    return useQuery<Category[], Error>({
      queryKey: ["categories", "list", params],
      queryFn: async () => {
        const queryParams = params || { limit: 10 };
        const queryString = new URLSearchParams(queryParams as any).toString();
        const response = await instance.get({
          url: `${ENDPOINTS.CATEGORIES.LIST}?${queryString}`,
        });
        // NestJS response structure might wrap data in success/data or return it directly
        if (response) {
          if (response.success && Array.isArray(response.data)) return response.data;
          if (Array.isArray(response)) return response;
          if (response.data && Array.isArray(response.data.data)) return response.data.data;
        }
        return [];
      },
    });
  };

  // 2. Create Category
  const createCategoryMutation = useMutation<any, Error, { name: string; description?: string }>({
    mutationFn: async (body) => {
      const response = await instance.post({
        url: ENDPOINTS.CATEGORIES.LIST,
        data: body,
      });
      if (response && (response.success || response.id)) return response;
      throw new Error(response?.message || "Failed to create category");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
  });

  // 3. Update Category
  const updateCategoryMutation = useMutation<any, Error, { id: string; name: string; description?: string }>({
    mutationFn: async ({ id, ...body }) => {
      const response = await instance.patch({
        url: `${ENDPOINTS.CATEGORIES.LIST}/${id}`,
        data: body,
      });
      if (response && (response.success || response.id)) return response;
      throw new Error(response?.message || "Failed to update category");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
  });

  // 4. Delete Category
  const deleteCategoryMutation = useMutation<any, Error, string>({
    mutationFn: async (id) => {
      const response = await instance.delete({
        url: `${ENDPOINTS.CATEGORIES.LIST}/${id}`,
      });
      if (response && (response.success || response.id)) return response;
      throw new Error(response?.message || "Failed to delete category");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
  });

  return {
    useCategoriesQuery,
    createCategory: createCategoryMutation.mutateAsync,
    isCreating: createCategoryMutation.isPending,
    updateCategory: updateCategoryMutation.mutateAsync,
    isUpdating: updateCategoryMutation.isPending,
    deleteCategory: deleteCategoryMutation.mutateAsync,
    isDeleting: deleteCategoryMutation.isPending,
  };
};
