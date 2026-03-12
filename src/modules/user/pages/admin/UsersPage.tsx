import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { DataTable } from "@/my-components/ui/data-table";
import { DataTablePagination } from "@/my-components/ui/data-table-paginated";
import { SelectField } from "@/my-components/form/SelectField";
import {
  getCoreRowModel,
  getFilteredRowModel,
  useReactTable,
  type ColumnFiltersState,
} from "@tanstack/react-table";
import { Plus, Shield, ChefHat, Bike } from "lucide-react";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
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

  const filterForm = useForm<{ role: UserRole | "all" }>({
    defaultValues: { role: "all" },
  });
  const roleFilter = filterForm.watch("role");

  const [createRole, setCreateRole] = useState<"admin" | "kitchen" | null>(
    null,
  );
  const [createRiderOpen, setCreateRiderOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<StaffUser | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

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

  // Accurate per-role totals — fetch count only (limit: 1) for each role
  const { data: adminCountData } = useGetStaffUsers({
    role: "admin",
    page: 1,
    limit: 1,
  });
  const { data: kitchenCountData } = useGetStaffUsers({
    role: "kitchen",
    page: 1,
    limit: 1,
  });
  const { data: riderCountData } = useGetStaffUsers({
    role: "rider",
    page: 1,
    limit: 1,
  });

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
    const userName = getUserName(userId);
    toggleUserStatus.mutate(userId, buildCallbacks("update", userName));
  };

  const handleViewDetails = (user: StaffUser) => {
    setSelectedUser(user);
    setDetailsOpen(true);
  };

  const handleEdit = (user: StaffUser) => {
    setSelectedUser(user);
    setEditOpen(true);
  };

  const handleDelete = (userId: string) => setDeleteTarget(userId);

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    const userName = getUserName(deleteTarget);
    deleteStaffUser.mutate(
      deleteTarget,
      buildCallbacks("delete", userName, {
        onSuccess: () => setDeleteTarget(null),
      }),
    );
  };

  const handleCreateStaff = (data: CreateAdminUserFormValues) => {
    const role = createRole ?? "admin";
    createStaffUser.mutate(
      { ...data, role },
      buildCallbacks("create", data.profile.fullName || data.email, {
        onSuccess: () => setCreateRole(null),
      }),
    );
  };

  const handleCreateRider = (data: CreateRiderUserFormValues) => {
    createStaffUser.mutate(
      data,
      buildCallbacks("create", data.profile.riderName || data.email, {
        onSuccess: () => setCreateRiderOpen(false),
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
          setEditOpen(false);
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
          setEditOpen(false);
          setSelectedUser(null);
        },
      }),
    );
  };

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

  const adminCount = adminCountData?.pagination.total ?? 0;
  const kitchenCount = kitchenCountData?.pagination.total ?? 0;
  const riderCount = riderCountData?.pagination.total ?? 0;

  return (
    <div className="flex flex-col gap-6">
      <Helmet>
        <title>Users | MTG Meal</title>
      </Helmet>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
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
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        {/* Search */}
        <Input
          placeholder="Search by email..."
          value={(table.getColumn("email")?.getFilterValue() as string) ?? ""}
          onChange={(event) =>
            table.getColumn("email")?.setFilterValue(event.target.value)
          }
          className="w-full sm:max-w-xs"
        />

        {/* Role filter */}
        <div className="w-full sm:w-148">
          <SelectField
            name="role"
            control={filterForm.control}
            placeholder="Filter by role"
            fullWidth
            options={[
              { value: "all", label: "All Roles" },
              { value: "admin", label: "Admin" },
              { value: "kitchen", label: "Kitchen" },
              { value: "rider", label: "Rider" },
            ]}
            isClearable
          />
        </div>

        {/* Action buttons — pushed to the right */}
        <div className="flex gap-3 sm:ml-auto">
          <Button variant="outline" onClick={() => setCreateRole("admin")}>
            <Plus className="h-4 w-4 mr-2" />
            Add Admin
          </Button>
          <Button variant="outline" onClick={() => setCreateRole("kitchen")}>
            <Plus className="h-4 w-4 mr-2" />
            Add Kitchen
          </Button>
          <Button onClick={() => setCreateRiderOpen(true)}>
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
        <DataTablePagination table={table} showSelected={false} />
      </div>

      {/* Dialogs */}
      <CreateAdminDialog
        open={createRole !== null}
        onClose={() => setCreateRole(null)}
        onSubmit={handleCreateStaff}
        isLoading={createStaffUser.isPending}
        role={createRole ?? "admin"}
      />

      <CreateRiderDialog
        open={createRiderOpen}
        onClose={() => setCreateRiderOpen(false)}
        onSubmit={handleCreateRider}
        isLoading={createStaffUser.isPending}
        deliveryAreaOptions={deliveryAreaOptions}
      />

      <StaffDetailsDialog
        open={detailsOpen}
        onClose={() => {
          setDetailsOpen(false);
          setSelectedUser(null);
        }}
        user={selectedUser}
      />

      {selectedUser?.role === "rider" ? (
        <EditRiderDialog
          open={editOpen}
          onClose={() => {
            setEditOpen(false);
            setSelectedUser(null);
          }}
          onSubmit={handleUpdateRider}
          isLoading={updateRiderUser.isPending}
          user={selectedUser}
          deliveryAreaOptions={deliveryAreaOptions}
        />
      ) : (
        <EditAdminDialog
          open={editOpen}
          onClose={() => {
            setEditOpen(false);
            setSelectedUser(null);
          }}
          onSubmit={handleUpdateAdmin}
          isLoading={updateAdminUser.isPending}
          user={selectedUser}
        />
      )}

      <CustomDialog
        open={deleteTarget !== null}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        title="Delete User"
        description={`Are you sure you want to delete "${getUserName(deleteTarget ?? "")}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="error"
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
