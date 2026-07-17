import useFetchData from "../../../hooks/use-fetch-data";
import { ENDPOINTS } from "@/config/api/endpoints";

export const useSellerDashboardQuery = (
  isAuthenticated: boolean,
  role?: string,
  isApprovedVendor?: boolean,
) => {
  return useFetchData<any>({
    url: ENDPOINTS.ANALYTICS.SELLER_DASHBOARD,
    enabled: isAuthenticated && role === "SELLER" && !!isApprovedVendor,
  });
};
