import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DataTable } from "@/my-components/ui/data-table";
import { DataTablePagination } from "@/my-components/ui/data-table-paginated";
import {
  getCoreRowModel,
  getFilteredRowModel,
  useReactTable,
  type ColumnFiltersState,
} from "@tanstack/react-table";
import { Plus, Shield, ChefHat, Bike } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { CustomDialog } from "@/my-components/dialog/CustomDialog";
import { useMutationCallbacks } from "@/hooks/use-mutation-callbacks";

import { CreateAdminDialog } from "../../components/dialog/CreateAdminDialog";
import { CreateRiderDialog } from "../../components/dialog/CreateRiderDialog";
import { EditAdminDialog } from "../../components/dialog/EditAdminDialog";
import { EditRiderDialog } from "../../components/dialog/EditRiderDialog";
import { StaffDetailsDialog } from "../../components/dialog/StaffDetailsDialog";
import { getStaffColumns } from "../../components/table/staff.columns";
import {
  useCreateStaffUser,
  useDeleteStaffUser,
  useGetStaffUsers,
  useToggleUserStatus,
  useUpdateAdminUser,
  useUpdateRiderUser,
} from "../../queries/user-management.queries";
import type { StaffUser, UserRole } from "../../types/user.types";
import type {
  CreateAdminUserFormValues,
  CreateRiderUserFormValues,
  UpdateAdminUserFormValues,
  UpdateRiderUserFormValues,
} from "../../schemas/user-management.schema";
import { useGetAllDeliveryArea } from "@/modules/user/queries/address.queries";
import { mapDeliveryAreasToOptions } from "@/utils/select-options.utils";

export default function UsersPage() {
  // Table state
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [roleFilter, setRoleFilter] = useState<UserRole | "all">("all");

  // Dialog state
  const [createAdminDialogOpen, setCreateAdminDialogOpen] = useState(false);
  const [createKitchenDialogOpen, setCreateKitchenDialogOpen] = useState(false);
  const [createRiderDialogOpen, setCreateRiderDialogOpen] = useState(false);
  const [editAdminDialogOpen, setEditAdminDialogOpen] = useState(false);
  const [editRiderDialogOpen, setEditRiderDialogOpen] = useState(false);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<StaffUser | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  // Queries
  const {
    data: staffData,
    isLoading: isStaffLoading,
    isError: isStaffError,
  } = useGetStaffUsers({
    page: pageIndex + 1,
    limit: pageSize,
    ...(roleFilter !== "all" && { role: roleFilter }),
  });
  const { data: deliveryAreasData } = useGetAllDeliveryArea();
  const deliveryAreaOptions = mapDeliveryAreasToOptions(deliveryAreasData);

  // Mutations
  const createStaffUser = useCreateStaffUser();
  const updateAdminUser = useUpdateAdminUser();
  const updateRiderUser = useUpdateRiderUser();
  const deleteStaffUser = useDeleteStaffUser();
  const toggleUserStatus = useToggleUserStatus();

  const { buildCallbacks } = useMutationCallbacks({ entityName: "User" });

  const getUserName = (userId: string) => {
    const user = staffData?.users.find((u) => u._id === userId);
    if (!user) return "User";
    if (user.role === "rider" && user.profile) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return (user.profile as any).riderName || user.email;
    }
    if (user.profile) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return (user.profile as any).fullName || user.email;
    }
    return user.email;
  };

  // Handlers
  const handleToggleStatus = (userId: string) => {
    toggleUserStatus.mutate(userId, {
      onSuccess: (data) => {
        toast.success(
          `User ${data.isActive ? "activated" : "deactivated"} successfully`,
        );
      },
      onError: () => {
        toast.error("Failed to update user status");
      },
    });
  };

  const handleViewDetails = (user: StaffUser) => {
    setSelectedUser(user);
    setDetailsDialogOpen(true);
  };

  const handleEdit = (user: StaffUser) => {
    setSelectedUser(user);
    if (user.role === "rider") {
      setEditRiderDialogOpen(true);
    } else {
      setEditAdminDialogOpen(true);
    }
  };

  const handleDelete = (userId: string) => {
    setDeleteTargetId(userId);
    setDeleteOpen(true);
  };

  const handleConfirmDelete = () => {
    if (!deleteTargetId) return;

    const userName = getUserName(deleteTargetId);
    deleteStaffUser.mutate(
      deleteTargetId,
      buildCallbacks("delete", userName, {
        onSuccess: () => {
          setDeleteOpen(false);
          setDeleteTargetId(null);
        },
      }),
    );
  };

  const handleCreateAdmin = (data: CreateAdminUserFormValues) => {
    createStaffUser.mutate(
      data,
      buildCallbacks("create", data.profile.fullName || data.email, {
        onSuccess: () => setCreateAdminDialogOpen(false),
      }),
    );
  };

  const handleCreateKitchen = (data: CreateAdminUserFormValues) => {
    createStaffUser.mutate(
      { ...data, role: "kitchen" },
      buildCallbacks("create", data.profile.fullName || data.email, {
        onSuccess: () => setCreateKitchenDialogOpen(false),
      }),
    );
  };

  const handleCreateRider = (data: CreateRiderUserFormValues) => {
    createStaffUser.mutate(
      data,
      buildCallbacks("create", data.profile.riderName || data.email, {
        onSuccess: () => setCreateRiderDialogOpen(false),
      }),
    );
  };

  const handleUpdateAdmin = (data: UpdateAdminUserFormValues) => {
    if (!selectedUser) return;
    const userName = getUserName(selectedUser._id);
    updateAdminUser.mutate(
      { userId: selectedUser._id, data },
      buildCallbacks("update", userName, {
        onSuccess: () => {
          setEditAdminDialogOpen(false);
          setSelectedUser(null);
        },
      }),
    );
  };

  const handleUpdateRider = (data: UpdateRiderUserFormValues) => {
    if (!selectedUser) return;
    const userName = getUserName(selectedUser._id);
    updateRiderUser.mutate(
      { userId: selectedUser._id, data },
      buildCallbacks("update", userName, {
        onSuccess: () => {
          setEditRiderDialogOpen(false);
          setSelectedUser(null);
        },
      }),
    );
  };

  // Column definitions
  const columns = useMemo(
    () =>
      getStaffColumns({
        onToggleStatus: handleToggleStatus,
        onViewDetails: handleViewDetails,
        onEdit: handleEdit,
        onDelete: handleDelete,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  // Table
  const table = useReactTable({
    data: staffData?.users ?? [],
    columns,
    pageCount: staffData?.pagination
      ? Math.ceil(staffData.pagination.total / pageSize)
      : 0,
    state: {
      columnFilters,
      pagination: { pageIndex, pageSize },
    },
    manualPagination: true,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnFiltersChange: setColumnFilters,
    onPaginationChange: (updater) => {
      const newState =
        typeof updater === "function"
          ? updater({ pageIndex, pageSize })
          : updater;
      setPageIndex(newState.pageIndex);
      setPageSize(newState.pageSize);
    },
  });

  // Stats
  const adminCount =
    staffData?.users.filter((u) => u.role === "admin").length ?? 0;
  const kitchenCount =
    staffData?.users.filter((u) => u.role === "kitchen").length ?? 0;
  const riderCount =
    staffData?.users.filter((u) => u.role === "rider").length ?? 0;

  return (
    <div className="flex flex-col gap-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Admin Users</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{adminCount}</div>
            <p className="text-xs text-muted-foreground">
              System administrators
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Kitchen Staff</CardTitle>
            <ChefHat className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{kitchenCount}</div>
            <p className="text-xs text-muted-foreground">
              Kitchen team members
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Riders</CardTitle>
            <Bike className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{riderCount}</div>
            <p className="text-xs text-muted-foreground">Delivery personnel</p>
          </CardContent>
        </Card>
      </div>

      {/* Actions and Filters */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Input
            placeholder="Filter by email..."
            value={(table.getColumn("email")?.getFilterValue() as string) ?? ""}
            onChange={(event) =>
              table.getColumn("email")?.setFilterValue(event.target.value)
            }
            className="max-w-xs"
          />
          <Select
            value={roleFilter}
            onValueChange={(value) => setRoleFilter(value as UserRole | "all")}
          >
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Filter by role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Roles</SelectItem>
              <SelectItem value="admin">Admin</SelectItem>
              <SelectItem value="kitchen">Kitchen</SelectItem>
              <SelectItem value="rider">Rider</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => setCreateAdminDialogOpen(true)}
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Admin
          </Button>
          <Button
            variant="outline"
            onClick={() => setCreateKitchenDialogOpen(true)}
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Kitchen
          </Button>
          <Button onClick={() => setCreateRiderDialogOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Rider
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="space-y-3">
        <DataTable
          table={table}
          isLoading={isStaffLoading}
          isError={isStaffError}
          errorMessage="Failed to load staff users."
          noDataMessage={
            staffData?.users.length === 0 ? "No staff users found." : undefined
          }
        />
        <DataTablePagination table={table} />
      </div>

      {/* Dialogs */}
      <CreateAdminDialog
        open={createAdminDialogOpen}
        onClose={() => setCreateAdminDialogOpen(false)}
        onSubmit={handleCreateAdmin}
        isLoading={createStaffUser.isPending}
        role="admin"
      />

      <CreateAdminDialog
        open={createKitchenDialogOpen}
        onClose={() => setCreateKitchenDialogOpen(false)}
        onSubmit={handleCreateKitchen}
        isLoading={createStaffUser.isPending}
        role="kitchen"
      />

      <CreateRiderDialog
        open={createRiderDialogOpen}
        onClose={() => setCreateRiderDialogOpen(false)}
        onSubmit={handleCreateRider}
        isLoading={createStaffUser.isPending}
        deliveryAreaOptions={deliveryAreaOptions}
      />

      <StaffDetailsDialog
        open={detailsDialogOpen}
        onClose={() => {
          setDetailsDialogOpen(false);
          setSelectedUser(null);
        }}
        user={selectedUser}
      />

      <EditAdminDialog
        open={editAdminDialogOpen}
        onClose={() => {
          setEditAdminDialogOpen(false);
          setSelectedUser(null);
        }}
        onSubmit={handleUpdateAdmin}
        isLoading={updateAdminUser.isPending}
        user={selectedUser}
      />

      <EditRiderDialog
        open={editRiderDialogOpen}
        onClose={() => {
          setEditRiderDialogOpen(false);
          setSelectedUser(null);
        }}
        onSubmit={handleUpdateRider}
        isLoading={updateRiderUser.isPending}
        user={selectedUser}
        deliveryAreaOptions={deliveryAreaOptions}
      />

      <CustomDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title="Delete User"
        description={`Are you sure you want to delete ${getUserName(deleteTargetId ?? "")} "user"?`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="default"
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
