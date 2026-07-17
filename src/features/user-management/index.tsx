"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useUserManagementHook } from "./hooks/user-management";
import UserList from "./components/userList";
import UserFormModal from "./components/userFormModal";
import ConfirmDeleteDialog from "@/components/confirmDeleteDialog";
import ConfirmApproveDialog from "@/components/confirmApproveDialog";
import { UserProfile } from "./types";
import { Users, Store, BarChart3, Search } from "lucide-react";
import Sidebar from "@/components/sidebar";
import TablePagination from "@/components/tablePagination";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function UserManagement() {
  const {
    useUsersQuery,
    useVendorsQuery,
    updateUser,
    isUpdating,
    deleteUser,
    isDeleting,
    updateVendorApproval,
    isUpdatingVendorApproval,
  } = useUserManagementHook();

  const searchParams = useSearchParams();
  const router = useRouter();
  const tabParam = searchParams.get("tab");
  const activeTab = tabParam === "vendors" ? "vendors" : "users";

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [selectedRole, setSelectedRole] = useState("all-roles");
  const [selectedVendorStatus, setSelectedVendorStatus] =
    useState("all-status");
  const [limit, setLimit] = useState(10);

  // Reset page and search filters whenever URL tab parameter changes
  useEffect(() => {
    setSearch("");
    setPage(1);
    setSelectedRole("all-roles");
    setSelectedVendorStatus("all-status");
  }, [tabParam]);

  // Active query based on tab selection
  const usersParams: Record<string, any> = { page, limit, search };
  if (selectedRole !== "all-roles") {
    usersParams.role = selectedRole;
  }
  const usersQuery = useUsersQuery(usersParams);

  const vendorsParams: Record<string, any> = { page, limit, search };
  if (selectedVendorStatus !== "all-status") {
    vendorsParams.isApprovedVendor =
      selectedVendorStatus === "approved" ? "true" : "false";
  }
  const vendorsQuery = useVendorsQuery(vendorsParams);

  // Get active query states
  const activeQuery = activeTab === "users" ? usersQuery : vendorsQuery;

  // Modal / Dialog States
  const [selectedUser, setSelectedUser] = useState<UserProfile | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [vendorAction, setVendorAction] = useState<{
    id: string;
    type: "approve" | "reject";
  } | null>(null);

  const handleEdit = (user: UserProfile) => {
    setSelectedUser(user);
    setIsEditOpen(true);
  };

  const handleDeleteClick = (id: string) => {
    setDeleteId(id);
  };

  const handleConfirmDelete = async () => {
    if (deleteId) {
      try {
        await deleteUser(deleteId);
        setDeleteId(null);
      } catch (err: any) {
        const apiMessage =
          err.response?.data?.message ||
          err.data?.message ||
          (err.message && err.message.includes("400")
            ? "You cannot delete seller as products of the seller are still there"
            : err.message) ||
          "Failed to delete user";
        toast.error(apiMessage);
      }
    }
  };

  const handleApproveClick = (id: string) => {
    setVendorAction({ id, type: "approve" });
  };

  const handleRejectClick = (id: string) => {
    setVendorAction({ id, type: "reject" });
  };

  const handleConfirmVendorAction = async () => {
    if (vendorAction) {
      const { id, type } = vendorAction;
      const isApprove = type === "approve";
      try {
        await updateVendorApproval({ id, isApprovedVendor: isApprove });
        setVendorAction(null);
        toast.success(
          isApprove
            ? "Vendor approved successfully!"
            : "Vendor application rejected.",
        );
      } catch (err: any) {
        toast.error(err.message || `Failed to ${type} vendor`);
      }
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setPage(1); // Reset page to 1 on new search
  };

  const rawListData = Array.isArray(activeQuery.data)
    ? activeQuery.data
    : activeQuery.data?.data || [];

  const listData =
    activeTab === "users"
      ? rawListData.filter((item: any) => item.role !== "ADMIN")
      : rawListData;

  const metadata = ((!Array.isArray(activeQuery.data) &&
    activeQuery.data?.metadata) ||
    {}) as any;
  const totalCount = metadata.total ?? listData.length;
  const totalPages =
    (metadata.totalPages ?? Math.ceil(totalCount / limit)) || 1;

  return (
    <div className="w-full min-h-screen bg-gray-50/50 text-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <Sidebar
            activeTab={activeTab}
            onTabChange={(tab) => {
              router.push(`/user-management?tab=${tab}`);
            }}
          />

          {/* Content Pane */}
          <main className="flex-1 space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-200 pb-6">
              <div>
                <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
                  {activeTab === "users"
                    ? "Users"
                    : activeTab === "vendors"
                      ? "Vendor Approvals"
                      : "Vendor Sales Analytics"}
                </h1>
                <p className="text-gray-500 text-sm mt-1 font-medium">
                  {activeTab === "users"
                    ? "Browse and manage platform users, toggle access rights, and block accounts."
                    : activeTab === "vendors"
                      ? "Review and approve or reject marketplace seller applications."
                      : "Monitor total sales, item counts, and revenue statistics per vendor."}
                </p>
              </div>
            </div>

            {/* Search/Filter Bar */}
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center bg-white p-4 rounded-2xl border border-gray-200 shadow-sm">
              <div className="relative flex-grow max-w-md">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <Search size={18} />
                </span>
                <input
                  type="text"
                  placeholder={`Search ${activeTab}...`}
                  value={search}
                  onChange={handleSearchChange}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all text-sm bg-gray-50/50 text-gray-900 placeholder-gray-400"
                />
              </div>

              {activeTab === "users" && (
                <div className="w-full sm:w-48">
                  <Select
                    value={selectedRole}
                    onValueChange={(val) => {
                      setSelectedRole(val || "all-roles");
                      setPage(1);
                    }}
                  >
                    <SelectTrigger className="w-full h-10 bg-white border border-gray-200 rounded-xl px-4 py-2 text-sm text-gray-850 font-bold focus:outline-none focus:ring-2 focus:ring-black cursor-pointer">
                      <SelectValue>
                        {selectedRole === "all-roles"
                          ? "All roles"
                          : selectedRole === "USER"
                            ? "User"
                            : selectedRole === "SELLER"
                              ? "Seller"
                              : "All roles"}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all-roles">All roles</SelectItem>
                      <SelectItem value="USER">User</SelectItem>
                      <SelectItem value="SELLER">Seller</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              {activeTab === "vendors" && (
                <div className="w-full sm:w-48">
                  <Select
                    value={selectedVendorStatus}
                    onValueChange={(val) => {
                      setSelectedVendorStatus(val || "all-status");
                      setPage(1);
                    }}
                  >
                    <SelectTrigger className="w-full h-10 bg-white border border-gray-200 rounded-xl px-4 py-2 text-sm text-gray-850 font-bold focus:outline-none focus:ring-2 focus:ring-black cursor-pointer">
                      <SelectValue>
                        {selectedVendorStatus === "all-status"
                          ? "All Status"
                          : selectedVendorStatus === "approved"
                            ? "Approved"
                            : "Pending Approval"}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all-status">All Status</SelectItem>
                      <SelectItem value="approved">Approved</SelectItem>
                      <SelectItem value="pending">Pending Approval</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>

            {/* Main List */}
            <UserList
              type={activeTab}
              data={listData}
              isLoading={activeQuery.isLoading}
              onEdit={handleEdit}
              onDelete={handleDeleteClick}
              onApprove={handleApproveClick}
              onReject={handleRejectClick}
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
              limit={limit}
              onLimitChange={setLimit}
            />
          </main>
        </div>
      </div>

      {/* Modals */}
      <UserFormModal
        user={selectedUser}
        isOpen={isEditOpen}
        onClose={() => {
          setIsEditOpen(false);
          setSelectedUser(null);
        }}
        onSave={async (id, body) => {
          await updateUser({ id, body });
        }}
        isSaving={isUpdating}
      />

      <ConfirmDeleteDialog
        isOpen={deleteId !== null}
        onClose={() => setDeleteId(null)}
        onConfirm={handleConfirmDelete}
        isDeleting={isDeleting}
        title="Delete User"
        itemName={listData.find((u: any) => u.id === deleteId)?.name || ""}
      />

      <ConfirmApproveDialog
        isOpen={vendorAction !== null}
        onClose={() => setVendorAction(null)}
        onConfirm={handleConfirmVendorAction}
        isApproving={isUpdatingVendorApproval}
        action={vendorAction?.type || "approve"}
        itemName={
          listData.find((u: any) => u.id === vendorAction?.id)?.name || ""
        }
      />
    </div>
  );
}
