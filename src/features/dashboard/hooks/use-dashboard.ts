import { useQuery } from "@tanstack/react-query";
import instance from "@/config/instance/instance";
import { ENDPOINTS } from "@/config/api/endpoints";
import { DashboardSummary, DashboardCharts } from "../types";

export const useDashboardHook = () => {
  const useSummaryQuery = () => {
    return useQuery<DashboardSummary, Error>({
      queryKey: ["analytics", "dashboard", "summary"],
      queryFn: async () => {
        const response = await instance.get({ url: ENDPOINTS.ANALYTICS.SUMMARY });
        if (response) {
          if (response.success && response.data) return response.data;
          if (response.data) return response.data;
          return response;
        }
        throw new Error("Failed to fetch summary stats");
      },
    });
  };

  const useChartsQuery = () => {
    return useQuery<DashboardCharts, Error>({
      queryKey: ["analytics", "dashboard", "charts"],
      queryFn: async () => {
        const response = await instance.get({ url: ENDPOINTS.ANALYTICS.CHARTS });
        if (response) {
          if (response.success && response.data) return response.data;
          if (response.data) return response.data;
          return response;
        }
        throw new Error("Failed to fetch charts stats");
      },
    });
  };

  return {
    useSummaryQuery,
    useChartsQuery,
  };
};
