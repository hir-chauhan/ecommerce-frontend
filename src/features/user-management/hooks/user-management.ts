import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import instance from "@/config/instance/instance";
import { ENDPOINTS } from "@/config/api/endpoints";
import {
  UserProfile,
  PaginatedResponse,
  UpdateUserDto,
  VendorSalesStats,
  UserListParams,
} from "../types";
import { buildQueryString } from "@/utils/storage";

export const useUserManagementHook = () => {
  const queryClient = useQueryClient();

  // 1. Fetch Profile
  const useProfileQuery = (enabled = true) => {
    return useQuery<UserProfile, Error>({
      queryKey: ["users", "profile"],
      queryFn: async () => {
        const response = await instance.get({ url: ENDPOINTS.AUTH.PROFILE });
        if (response) {
          if (response.success && response.data) return response.data;
          if (response.email) return response;
        }
        // Fallback to secondary endpoint if first fails
        const altResponse = await instance.get({ url: "/users/profile" });
        if (altResponse) {
          if (altResponse.success && altResponse.data) return altResponse.data;
          if (altResponse.email) return altResponse;
        }
        throw new Error("Failed to fetch profile");
      },
      enabled,
    });
  };

  // 2. Fetch Users List (Paginated)
  const useUsersQuery = (params: UserListParams) => {
    return useQuery<PaginatedResponse<UserProfile>, Error>({
      queryKey: ["users", "list", params],
      queryFn: async () => {
        const queryString = buildQueryString(params as Record<string, unknown>);
        const response = await instance.get({ url: `${ENDPOINTS.USERS.LIST}${queryString}` });
        if (response) return response;
        throw new Error("Failed to fetch users");
      },
    });
  };

  // 3. Fetch Vendors List (Paginated)
  const useVendorsQuery = (params: UserListParams, enabled = true) => {
    return useQuery<PaginatedResponse<UserProfile>, Error>({
      queryKey: ["users", "vendors", params],
      queryFn: async () => {
        const queryString = buildQueryString(params as Record<string, unknown>);
        const response = await instance.get({ url: `${ENDPOINTS.USERS.VENDORS}${queryString}` });
        if (response) return response;
        throw new Error("Failed to fetch vendors");
      },
      enabled,
    });
  };

  // 4. Fetch Vendor Sales Stats
  const useVendorSalesQuery = (params: UserListParams) => {
    return useQuery<PaginatedResponse<VendorSalesStats>, Error>({
      queryKey: ["users", "vendors", "sales", params],
      queryFn: async () => {
        const queryString = buildQueryString(params as Record<string, unknown>);
        const response = await instance.get({ url: `${ENDPOINTS.USERS.VENDOR_SALES}${queryString}` });
        if (response) return response;
        throw new Error("Failed to fetch vendor sales");
      },
    });
  };

  // 5. Update User details (Role/Status)
  const updateMutation = useMutation<any, Error, { id: string; body: UpdateUserDto }>({
    mutationFn: async ({ id, body }) => {
      const response = await instance.patch({
        url: `${ENDPOINTS.USERS.LIST}/${id}`,
        data: body,
      });
      if (response?.success) return response;
      throw new Error(response?.message || "Failed to update user");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  // 6. Delete User
  const deleteMutation = useMutation<any, Error, string>({
    mutationFn: async (id) => {
      const response = await instance.delete({
        url: `${ENDPOINTS.USERS.LIST}/${id}`,
      });
      if (response?.success) return response;
      throw new Error(response?.message || "Failed to delete user");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  // 8. Update Vendor Approval Status (Approve/Reject)
  const updateVendorApprovalMutation = useMutation<any, Error, { id: string; isApprovedVendor: boolean }>({
    mutationFn: async ({ id, isApprovedVendor }) => {
      const response = await instance.patch({
        url: ENDPOINTS.USERS.APPROVE(id),
        data: { isApprovedVendor },
      });
      if (response?.success || response?.id || typeof response === "object") return response;
      throw new Error(response?.message || "Failed to update vendor approval");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  return {
    useProfileQuery,
    useUsersQuery,
    useVendorsQuery,
    useVendorSalesQuery,
    updateUser: updateMutation.mutateAsync,
    isUpdating: updateMutation.isPending,
    deleteUser: deleteMutation.mutateAsync,
    isDeleting: deleteMutation.isPending,
    updateVendorApproval: updateVendorApprovalMutation.mutateAsync,
    isUpdatingVendorApproval: updateVendorApprovalMutation.isPending,
  };
};
