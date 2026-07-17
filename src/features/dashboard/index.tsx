"use client";

import React from "react";
import Sidebar from "@/components/sidebar";
import { useDashboardHook } from "./hooks/use-dashboard";
import DashboardStatCard from "./components/dashboardStatCard";
import DashboardCharts from "./components/dashboardCharts";
import { ShieldCheck } from "lucide-react";

export default function Dashboard() {
  const { useSummaryQuery, useChartsQuery } = useDashboardHook();

  const summaryQuery = useSummaryQuery();
  const chartsQuery = useChartsQuery();

  return (
    <div className="w-full min-h-screen bg-gray-50/50 text-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar navigation */}
          <Sidebar />

          {/* Main Dashboard Content */}
          <div className="flex-1 space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gray-200 pb-6">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
                    Dashboard
                  </h1>
                </div>
                <p className="text-gray-500 text-sm">
                  Users monthly inventory analytics summary.
                </p>
              </div>
            </div>

            <DashboardStatCard
              summary={summaryQuery.data}
              isLoading={summaryQuery.isLoading}
            />

            {/* Charts Visualizations */}
            <DashboardCharts
              charts={chartsQuery.data}
              isLoading={chartsQuery.isLoading}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
