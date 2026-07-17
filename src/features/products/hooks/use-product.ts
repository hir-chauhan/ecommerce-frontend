import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import instance from "@/config/instance/instance";
import { ENDPOINTS } from "@/config/api/endpoints";
import { buildQueryString } from "@/utils/storage";

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  discountPrice?: number;
  image: string;
  categoryId: string;
  category?: {
    id: string;
    name: string;
  };
  vendorId?: string;
  createdAt: string;
}

export const useProductHook = () => {
  const queryClient = useQueryClient();

  // 1. Fetch Products
  const useProductsQuery = (params: Record<string, any> = {}) => {
    return useQuery<{ data: Product[]; metadata?: any }, Error>({
      queryKey: ["products", "admin-list", params],
      queryFn: async () => {
        const queryString = buildQueryString(params);
        const response = await instance.get({
          url: `${ENDPOINTS.PRODUCTS.LIST}${queryString}`,
        });
        if (response) {
          if (response.success && response.data) return response;
          if (Array.isArray(response)) return { data: response };
          if (Array.isArray(response.data)) return { data: response.data, metadata: response.metadata };
        }
        return { data: [] };
      },
    });
  };

  // 2. Create Product
  const createProductMutation = useMutation<any, Error, Partial<Product>>({
    mutationFn: async (body) => {
      const response = await instance.post({
        url: ENDPOINTS.PRODUCTS.CREATE,
        data: body,
      });
      if (response && (response.success || response.id)) return response;
      throw new Error(response?.message || "Failed to create product");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["analytics"] });
    },
  });

  // 3. Update Product
  const updateProductMutation = useMutation<any, Error, { id: string; body: Partial<Product> }>({
    mutationFn: async ({ id, body }) => {
      const response = await instance.patch({
        url: `${ENDPOINTS.PRODUCTS.CREATE}/${id}`,
        data: body,
      });
      if (response && (response.success || response.id)) return response;
      throw new Error(response?.message || "Failed to update product");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["analytics"] });
    },
  });

  // 4. Delete Product
  const deleteProductMutation = useMutation<any, Error, string>({
    mutationFn: async (id) => {
      const response = await instance.delete({
        url: `${ENDPOINTS.PRODUCTS.CREATE}/${id}`,
      });
      if (response && (response.success || response.id)) return response;
      throw new Error(response?.message || "Failed to delete product");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["analytics"] });
    },
  });

  // 5. Fetch Single Product Detail
  const useSingleProductQuery = (id: string, enabled: boolean = true) => {
    return useQuery<Product, Error>({
      queryKey: ["products", "detail", id],
      queryFn: async () => {
        const response = await instance.get({ url: ENDPOINTS.PRODUCTS.VIEW(id) });
        if (response) {
          if (response.success && response.data) return response.data;
          if (response.data) return response.data;
        }
        return response;
      },
      enabled: !!id && enabled,
    });
  };

  return {
    useProductsQuery,
    useSingleProductQuery,
    createProduct: createProductMutation.mutateAsync,
    isCreating: createProductMutation.isPending,
    updateProduct: updateProductMutation.mutateAsync,
    isUpdating: updateProductMutation.isPending,
    deleteProduct: deleteProductMutation.mutateAsync,
    isDeleting: deleteProductMutation.isPending,
  };
};
