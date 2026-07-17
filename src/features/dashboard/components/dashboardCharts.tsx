"use client";

import React from "react";
import type { DashboardCharts } from "../types";
import { TrendingUp, AlertTriangle, Flame } from "lucide-react";

interface DashboardChartsProps {
  charts: DashboardCharts | undefined;
  isLoading: boolean;
}

export default function DashboardCharts({ charts, isLoading }: DashboardChartsProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-pulse">
        <div className="h-80 bg-white border border-gray-250 rounded-2xl p-6"></div>
        <div className="h-80 bg-white border border-gray-250 rounded-2xl p-6"></div>
      </div>
    );
  }

  // Find max sales for monthly trend relative styling
  const monthlySales = charts?.monthlySales ?? [];
  const maxMonthlySales = monthlySales.reduce((max, s) => (s.sales > max ? s.sales : max), 0) || 1;

  // Find max seller count relative styling
  const bestSellers = charts?.bestSellers ?? [];
  const maxSellersCount = bestSellers.reduce((max, s) => (s.sales > max ? s.sales : max), 0) || 1;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* 1. Monthly Sales Revenue Trend */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-6">
        <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
          <TrendingUp className="text-blue-600" size={22} />
          <div>
            <h3 className="font-extrabold text-gray-900 text-base">Monthly Sales Performance</h3>
            <p className="text-xs text-gray-500 font-semibold">Revenue tracking by month</p>
          </div>
        </div>

        {monthlySales.length === 0 ? (
          <p className="text-gray-500 text-sm text-center py-12">No sales data available</p>
        ) : (
          <div className="overflow-x-auto pb-2 select-none">
            <div className="flex items-end justify-between h-48 pt-4 gap-2 min-w-[480px]">
              {monthlySales.map((item, i) => {
                const heightPct = (item.sales / maxMonthlySales) * 100;
                return (
                  <div key={i} className="flex flex-col items-center flex-1 space-y-2 group">
                    <div className="relative w-full flex justify-center">
                      <span className="absolute bottom-full mb-1 text-[10px] font-extrabold text-white opacity-0 group-hover:opacity-100 bg-black px-2 py-0.5 rounded-md transition-opacity z-15 whitespace-nowrap">
                        ${item.sales}
                      </span>
                      <div
                        style={{ height: `${Math.max(10, heightPct)}%` }}
                        className="w-8 bg-gradient-to-t from-blue-500/60 to-blue-600 rounded-t-lg transition-all group-hover:brightness-110"
                      />
                    </div>
                    <span className="text-[10px] font-bold text-gray-400">{item.month}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* 2. Best Sellers */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-6">
        <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
          <Flame className="text-orange-500" size={22} />
          <div>
            <h3 className="font-extrabold text-gray-900 text-base">Best Selling Products</h3>
            <p className="text-xs text-gray-500 font-semibold">Top products by sales count</p>
          </div>
        </div>

        {bestSellers.length === 0 ? (
          <p className="text-gray-500 text-sm text-center py-12">No data available</p>
        ) : (
          <div className="space-y-4">
            {bestSellers.slice(0, 4).map((item, i) => {
              const pct = (item.sales / maxSellersCount) * 100;
              return (
                <div key={i} className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-gray-700 truncate max-w-[200px]">{item.title}</span>
                    <span className="font-extrabold text-gray-955">{item.sales} sold</span>
                  </div>
                  <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden border border-gray-200">
                    <div
                      style={{ width: `${pct}%` }}
                      className="bg-gradient-to-r from-orange-500 to-amber-500 h-full rounded-full"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 3. Low Stock Warning */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-6 lg:col-span-2">
        <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
          <AlertTriangle className="text-yellow-600" size={22} />
          <div>
            <h3 className="font-extrabold text-gray-900 text-base">Low Stock Alerts</h3>
            <p className="text-xs text-gray-500 font-semibold">Products with critical stock levels</p>
          </div>
        </div>

        {!charts?.lowStockProducts || charts.lowStockProducts.length === 0 ? (
          <p className="text-gray-500 text-sm text-center py-6">All products are adequately stocked.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {charts.lowStockProducts.map((item, i) => (
              <div
                key={i}
                className="bg-yellow-50/30 border border-yellow-500/10 p-4 rounded-xl flex items-center justify-between shadow-inner"
              >
                <div className="truncate max-w-[250px]">
                  <p className="text-xs font-bold text-gray-800 truncate">{item.title}</p>
                  <p className="text-[10px] text-gray-400 font-semibold mt-0.5">Critical Inventory Level</p>
                </div>
                <span className="px-2.5 py-1 bg-yellow-100 text-yellow-800 border border-yellow-200 rounded-lg text-xs font-extrabold">
                  {item.stock} left
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
