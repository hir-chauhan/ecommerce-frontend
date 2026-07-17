export interface DashboardSummary {
  totalUsers: number;
  totalVendors: number;
  totalCategories: number;
  totalProducts: number;
  pendingVendorRequests: number;
  pendingProductApprovals: number;
  totalRevenue: number;
  totalOrders: number;
}

export interface MonthlySalesStats {
  month: string;
  sales: number;
}

export interface BestSellerStats {
  title: string;
  sales: number;
}

export interface LowStockProductStats {
  title: string;
  stock: number;
}

export interface DashboardCharts {
  monthlySales: MonthlySalesStats[];
  bestSellers: BestSellerStats[];
  lowStockProducts: LowStockProductStats[];
}
