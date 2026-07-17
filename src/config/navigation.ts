import { LayoutDashboard, Users, Store, FolderHeart, PackageOpen, LucideIcon } from "lucide-react";

export interface NavigationItem {
  label: string;
  href: string;
  icon: LucideIcon;
  tabKey?: "users" | "vendors" | "sales";
  requiredRoles?: ("ADMIN" | "SELLER")[];
}

export const SIDEBAR_ITEMS: NavigationItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    requiredRoles: ["ADMIN"],
  },
  {
    label: "Seller Dashboard",
    href: "/seller-dashboard",
    icon: LayoutDashboard,
    requiredRoles: ["SELLER"],
  },
  {
    label: "Users",
    href: "/user-management?tab=users",
    icon: Users,
    tabKey: "users",
    requiredRoles: ["ADMIN"],
  },
  {
    label: "Vendor Approvals",
    href: "/user-management?tab=vendors",
    icon: Store,
    tabKey: "vendors",
    requiredRoles: ["ADMIN"],
  },
  {
    label: "Category Management",
    href: "/category",
    icon: FolderHeart,
    requiredRoles: ["ADMIN"],
  },
  {
    label: "Product Inventory",
    href: "/products",
    icon: PackageOpen,
    requiredRoles: ["ADMIN", "SELLER"],
  },
];
