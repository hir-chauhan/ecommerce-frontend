"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, ShieldCheck, Store } from "lucide-react";
import { SIDEBAR_ITEMS } from "@/config/navigation";
import { useAuthStore } from "@/stores/use-auth-store";
import {
  Sidebar as SidebarUI,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";

interface SidebarProps {
  activeTab?: "users" | "vendors" | "sales";
  onTabChange?: (tab: "users" | "vendors" | "sales") => void;
}

export default function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const pathname = usePathname();
  const { user } = useAuthStore();
  const userRole = user?.role;

  const isUserMgmt = pathname === "/user-management";

  // Filter items based on user's role
  const allowedItems = SIDEBAR_ITEMS.filter((item) => {
    if (!item.requiredRoles) return true;
    return userRole && item.requiredRoles.includes(userRole as any);
  });

  const isAdmin = userRole === "ADMIN";

  return (
    <SidebarUI className="border-r border-gray-200 bg-white" collapsible="icon">
      <SidebarHeader className="border-b border-gray-100 p-4">
        <div className="flex items-center gap-3">
          <div className="bg-black text-white p-1.5 rounded-lg shrink-0">
            {isAdmin ? <ShieldCheck size={20} /> : <Store size={20} />}
          </div>
          <div className="group-data-[collapsible=icon]:hidden">
            <h3 className="font-extrabold text-gray-900 text-sm tracking-tight leading-none">
              {isAdmin ? "Admin Console" : "Seller Console"}
            </h3>
            <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">
              LuxeShop Theme
            </span>
          </div>
        </div>
      </SidebarHeader>

      {/* Nav Groups */}
      <SidebarContent className="p-2 space-y-4">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {allowedItems.map((item) => {
                // Determine if item is active
                const isTabActive = item.tabKey ? activeTab === item.tabKey : false;
                const isPathActive = pathname === item.href.split("?")[0];
                const isActive = item.tabKey ? (isUserMgmt && isTabActive) : isPathActive;

                const Icon = item.icon;

                // Handle special tab change action if we're on the User Management page
                if (item.tabKey && isUserMgmt && onTabChange) {
                  return (
                    <SidebarMenuItem key={item.label}>
                      <SidebarMenuButton
                        isActive={isActive}
                        onClick={() => onTabChange(item.tabKey!)}
                        tooltip={item.label}
                        className={`w-full font-bold px-3 py-2 rounded-xl transition-all cursor-pointer ${
                          isActive
                            ? "!bg-black !text-white hover:!bg-black hover:!text-white font-extrabold shadow-sm"
                            : "text-gray-600 hover:bg-gray-100 hover:text-black font-semibold"
                        }`}
                      >
                        <Icon size={18} />
                        <span>{item.label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                }

                return (
                  <SidebarMenuItem key={item.label}>
                    <SidebarMenuButton
                      isActive={isActive}
                      render={
                        <Link href={item.href}>
                          <Icon size={18} />
                          <span>{item.label}</span>
                        </Link>
                      }
                      tooltip={item.label}
                      className={`w-full font-bold px-3 py-2 rounded-xl transition-all ${
                        isActive
                          ? "!bg-black !text-white hover:!bg-black hover:!text-white font-extrabold shadow-sm"
                          : "text-gray-600 hover:bg-gray-100 hover:text-black font-semibold"
                      }`}
                    />
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* Footer Exit Console Button */}
      <SidebarFooter className="p-4 border-t border-gray-100">
        <Link
          href="/"
          className="flex items-center justify-center gap-2 w-full py-2.5 bg-gray-50 border border-gray-200 hover:bg-gray-100 text-gray-600 hover:text-black font-bold text-xs rounded-xl transition-all cursor-pointer group-data-[collapsible=icon]:p-2 group-data-[collapsible=icon]:justify-center"
          title="Exit Console"
        >
          <ArrowLeft size={14} className="shrink-0" />
          <span className="group-data-[collapsible=icon]:hidden">Exit Dashboard</span>
        </Link>
      </SidebarFooter>
    </SidebarUI>
  );
}
