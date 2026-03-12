import type { ColumnDef } from "@tanstack/react-table";
import type { RiderProfileReturnedData } from "@/modules/delivery/types/delivery-board.types";
import { Badge } from "@/components/ui/badge";
import { Clock, Wifi, WifiOff, CheckCircle, XCircle } from "lucide-react";
import { getTimeSinceUpdate } from "@/modules/delivery/utils/delivery.utils";

export const riderRosterColumns: ColumnDef<RiderProfileReturnedData>[] = [
  {
    accessorKey: "riderName",
    header: "Rider",
    cell: ({ row }) => (
      <span className="font-medium">{row.original.riderName}</span>
    ),
  },
  {
    accessorKey: "isActive",
    header: "Status",
    cell: ({ row }) =>
      row.original.isActive ? (
        <Badge
          variant="outline"
          className="text-green-600 border-green-300 gap-1"
        >
          <CheckCircle className="h-3 w-3" />
          Active
        </Badge>
      ) : (
        <Badge variant="outline" className="text-red-500 border-red-300 gap-1">
          <XCircle className="h-3 w-3" />
          Inactive
        </Badge>
      ),
  },
  {
    accessorKey: "isOnline",
    header: "Shift",
    cell: ({ row }) =>
      row.original.isOnline ? (
        <Badge variant="secondary" className="gap-1 text-green-600">
          <Wifi className="h-3 w-3" />
          On Shift
        </Badge>
      ) : (
        <Badge variant="secondary" className="gap-1 text-muted-foreground">
          <WifiOff className="h-3 w-3" />
          Offline
        </Badge>
      ),
  },
  {
    accessorKey: "lastLocationUpdate",
    header: "Last Seen",
    cell: ({ row }) =>
      row.original.lastLocationUpdate
        ? getTimeSinceUpdate(row.original.lastLocationUpdate)
        : "—",
  },
  {
    accessorKey: "trackingStartedAt",
    header: "Last Shift Start",
    cell: ({ row }) => {
      const ts = row.original.trackingStartedAt;
      if (!ts) return "—";
      return (
        <span className="flex items-center gap-1 text-muted-foreground">
          <Clock className="h-3 w-3" />
          {new Date(ts).toLocaleString("en-US", {
            month: "short",
            day: "numeric",
            hour: "numeric",
            minute: "2-digit",
          })}
        </span>
      );
    },
  },
  {
    accessorKey: "phoneNumber",
    header: "Phone",
    cell: ({ row }) => row.original.phoneNumber || "—",
  },
  {
    accessorKey: "deliveryAreas",
    header: "Delivery Areas",
    cell: ({ row }) => (
      <div className="flex flex-wrap gap-1">
        {row.original.deliveryAreas.map((area) => (
          <Badge key={area} variant="outline" className="text-xs">
            {area}
          </Badge>
        ))}
      </div>
    ),
  },
  {
    accessorKey: "vehicleType",
    header: "Vehicle",
    cell: ({ row }) => {
      const { vehicleType, vehiclePlateNumber } = row.original;
      if (!vehicleType) return "—";
      return vehiclePlateNumber
        ? `${vehicleType} · ${vehiclePlateNumber}`
        : vehicleType;
    },
  },
];
