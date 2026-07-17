export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
    REGISTER: "/auth/register",
    FORGOT_PASSWORD: "/auth/forgot-password",
    RESET_PASSWORD: "/auth/reset-password",
    PROFILE: "/users/profile",
  },
  USERS: {
    LIST: "/users",
    EDIT: (id: string) => `/users/${id}`,
    DELETE: (id: string) => `/users/${id}`,
    DETAIL: "/users",
    VENDORS: "/users/vendors/list",
    APPROVE: (id: string) => `/users/vendors/${id}/approval`,
    VENDOR_SALES: "/users/vendors/sales",
  },
  CATEGORIES: {
    CREATE: "/categories",
    LIST: "/categories",
    EDIT: (id: string) => `/categories/${id}`,
    DELETE: (id: string) => `/categories/${id}`,
  },
  PRODUCTS: {
    CREATE: "/products",
    LIST: "/products",
    EDIT: (id: string) => `/products/${id}`,
    DELETE: (id: string) => `/products/${id}`,
    VIEW: (id: string) => `/products/${id}`,
  },
  ANALYTICS: {
    SUMMARY: "/analytics/dashboard/summary",
    CHARTS: "/analytics/dashboard/charts",
    PLATFORM: "/analytics/platform",
    SELLER_DASHBOARD: "/analytics/seller/dashboard",
  },
};
