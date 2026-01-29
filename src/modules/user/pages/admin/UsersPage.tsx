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

import { CreateAdminDialog } from "../../components/dialog/CreateAdminDialog";
import { CreateRiderDialog } from "../../components/dialog/CreateRiderDialog";
import { StaffDetailsDialog } from "../../components/dialog/StaffDetailsDialog";
import { getStaffColumns } from "../../components/table/staff.columns";
import {
  useCreateStaffUser,
  useGetStaffUsers,
  useToggleUserStatus,
} from "../../queries/user-management.queries";
import type { StaffUser, UserRole } from "../../types/user.types";
import type {
  CreateAdminUserFormValues,
  CreateRiderUserFormValues,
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
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<StaffUser | null>(null);

  // Queries
  const { data: staffData } = useGetStaffUsers({
    page: pageIndex + 1,
    limit: pageSize,
    ...(roleFilter !== "all" && { role: roleFilter }),
  });
  const { data: deliveryAreasData } = useGetAllDeliveryArea();
  const deliveryAreaOptions = mapDeliveryAreasToOptions(deliveryAreasData);

  // Mutations
  const createStaffUser = useCreateStaffUser();
  const toggleUserStatus = useToggleUserStatus();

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

  const handleCreateAdmin = (data: CreateAdminUserFormValues) => {
    createStaffUser.mutate(data, {
      onSuccess: () => {
        toast.success("Admin user created successfully");
        setCreateAdminDialogOpen(false);
      },
      onError: () => {
        toast.error("Failed to create admin user");
      },
    });
  };

  const handleCreateKitchen = (data: CreateAdminUserFormValues) => {
    createStaffUser.mutate(
      { ...data, role: "kitchen" },
      {
        onSuccess: () => {
          toast.success("Kitchen user created successfully");
          setCreateKitchenDialogOpen(false);
        },
        onError: () => {
          toast.error("Failed to create kitchen user");
        },
      },
    );
  };

  const handleCreateRider = (data: CreateRiderUserFormValues) => {
    createStaffUser.mutate(data, {
      onSuccess: () => {
        toast.success("Rider user created successfully");
        setCreateRiderDialogOpen(false);
      },
      onError: () => {
        toast.error("Failed to create rider user");
      },
    });
  };

  // Column definitions
  const columns = useMemo(
    () =>
      getStaffColumns({
        onToggleStatus: handleToggleStatus,
        onViewDetails: handleViewDetails,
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
    </div>
  );
}
