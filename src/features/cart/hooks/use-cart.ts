"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import instance from "@/config/instance/instance";
import { useStore } from "@/stores/store";
import { useAuthStore } from "@/stores/use-auth-store";
import { useEffect } from "react";

export const useCart = () => {
  const queryClient = useQueryClient();
  const { isAuthenticated } = useAuthStore();
  const { cart: storeCart } = useStore();

  // 1. Fetch Cart Items (GET /cart)
  const useCartQuery = () => {
    const query = useQuery<any, Error>({
      queryKey: ["cart", "list"],
      queryFn: async () => {
        const response = await instance.get({ url: "/cart" });
        return response;
      },
      enabled: isAuthenticated,
    });

    // Automatically sync the React Query cache with the Zustand store!
    useEffect(() => {
      if (query.data) {
        // Extract array safely from the response
        let itemsArray: any[] = [];
        if (Array.isArray(query.data)) {
          itemsArray = query.data;
        } else if (query.data && typeof query.data === "object") {
          const res = query.data;
          // Check for nested wrapper patterns
          if (Array.isArray(res.data)) {
            itemsArray = res.data;
          } else if (res.data && Array.isArray(res.data.items)) {
            itemsArray = res.data.items;
          } else if (res.data && Array.isArray(res.data.data)) {
            itemsArray = res.data.data;
          } else if (Array.isArray(res.items)) {
            itemsArray = res.items;
          } else if (Array.isArray(res.cartItems)) {
            itemsArray = res.cartItems;
          }
        }

        // Map the backend cart item to match the frontend type
        const mappedItems = itemsArray.map((item: any) => {
          const product = item.product || {};
          return {
            id: product.id || item.productId,
            title: product.title || "Unknown Product",
            price: product.price || 0,
            image: product.image || "",
            category: typeof product.category === "object" ? product.category.name : (product.category || "General"),
            quantity: item.quantity || 1,
            productId: item.productId,
            cartItemId: item.id,
          };
        });
        useStore.setState({ cart: mappedItems });
      }
    }, [query.data]);

    return query;
  };

  // 2. Add Item to Cart (POST /cart)
  const useAddToCartMutation = () => {
    return useMutation<any, Error, { productId: string; quantity: number }>({
      mutationFn: async ({ productId, quantity }) => {
        const response = await instance.post({
          url: "/cart",
          data: { productId, quantity },
        });
        if (response && (response.success || response.id)) return response;
        return response;
      },
      onSuccess: () => {
        // Invalidate query to refetch cart and update state globally
        queryClient.invalidateQueries({ queryKey: ["cart"] });
      },
    });
  };

  // 3. Remove Item from Cart (DELETE /cart/:productId)
  const useRemoveFromCartMutation = () => {
    return useMutation<any, Error, string>({
      mutationFn: async (productId) => {
        const response = await instance.delete({ url: `/cart/${productId}` });
        return response;
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["cart"] });
      },
    });
  };

  // 4. Update Item Quantity (PATCH /cart/:productId)
  const useUpdateQuantityMutation = () => {
    return useMutation<any, Error, { productId: string; quantity: number }>({
      mutationFn: async ({ productId, quantity }) => {
        const response = await instance.patch({
          url: `/cart/${productId}`,
          data: { quantity },
        });
        return response;
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["cart"] });
      },
    });
  };

  return {
    useCartQuery,
    useAddToCartMutation,
    useRemoveFromCartMutation,
    useUpdateQuantityMutation,
  };
};
