export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: "USER" | "SELLER" | "ADMIN";
  status: "ACTIVE" | "BLOCKED";
  isApprovedVendor?: boolean;
  phone?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface UserListParams {
  page?: number;
  limit?: number;
  search?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  statusCode: number;
  message: string;
  metadata?: {
    page: number;
    limit: number;
    totalCount: number;
    totalPages: number;
  };
  data: T[];
}

export interface UpdateUserDto {
  name?: string;
  role?: "USER" | "SELLER" | "ADMIN";
  status?: "ACTIVE" | "BLOCKED";
}

export interface VendorSalesStats {
  id: string;
  name: string;
  email: string;
  totalProductsCount: number;
  totalSalesCount: number;
  totalSalesRevenue: number;
}
