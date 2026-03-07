import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { ColumnDef } from "@tanstack/react-table";
import type {
  AdminProfile,
  RiderProfile,
  StaffUser,
} from "../../types/user.types";
import { toISODate } from "@/utils/date.utils";
import { MoreHorizontal } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface StaffColumnsProps {
  onToggleStatus: (userId: string) => void;
  onViewDetails: (user: StaffUser) => void;
  onEdit: (user: StaffUser) => void;
  onDelete: (userId: string) => void;
}

const getRoleBadgeVariant = (
  role: string,
): "default" | "secondary" | "destructive" | "outline" => {
  switch (role) {
    case "admin":
      return "default";
    case "kitchen":
      return "secondary";
    case "rider":
      return "outline";
    default:
      return "secondary";
  }
};

const getProfileName = (user: StaffUser): string => {
  if (!user.profile) return "-";

  if (user.role === "rider") {
    return (user.profile as RiderProfile).riderName || "-";
  }

  return (user.profile as AdminProfile).fullName || "-";
};

const getProfilePhone = (user: StaffUser): string => {
  if (!user.profile) return "-";
  return user.profile.phoneNumber || "-";
};

export const getStaffColumns = ({
  onToggleStatus,
  onViewDetails,
  onEdit,
  onDelete,
}: StaffColumnsProps): ColumnDef<StaffUser>[] => [
  {
    id: "name",
    header: "Name",
    cell: ({ row }) => {
      const name = getProfileName(row.original);
      return <span className="font-medium">{name}</span>;
    },
  },
  {
    id: "email",
    accessorKey: "email",
    header: "Email",
  },
  {
    id: "role",
    accessorKey: "role",
    header: "Role",
    cell: ({ row }) => {
      const role = row.original.role;
      return (
        <Badge variant={getRoleBadgeVariant(role)} className="capitalize">
          {role}
        </Badge>
      );
    },
  },
  {
    id: "phone",
    header: "Phone",
    cell: ({ row }) => getProfilePhone(row.original),
  },
  {
    id: "status",
    header: "Status",
    cell: ({ row }) => {
      const isActive = row.original.profile?.isActive ?? false;
      return (
        <Badge variant={isActive ? "default" : "destructive"}>
          {isActive ? "Active" : "Inactive"}
        </Badge>
      );
    },
  },
  {
    id: "lastLoginAt",
    header: "Last Login",
    cell: ({ row }) => {
      const lastLogin = row.original.lastLoginAt;
      if (!lastLogin)
        return <span className="text-muted-foreground">Never</span>;
      return toISODate(lastLogin);
    },
  },
  {
    id: "createdAt",
    accessorKey: "createdAt",
    header: "Created At",
    cell: ({ row }) => toISODate(row.original.createdAt),
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const user = row.original;
      const isActive = user.profile?.isActive ?? false;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem onClick={() => onViewDetails(user)}>
              View Details
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onEdit(user)}>
              Edit User
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => onToggleStatus(user._id)}>
              {isActive ? "Deactivate" : "Activate"} User
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => onDelete(user._id)}
              className="text-destructive focus:text-destructive"
            >
              Delete User
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
