import { Helmet } from "react-helmet-async";
import { useState, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MapPin, RefreshCw, Users, Clock, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SelectField } from "@/my-components/form/SelectField";
import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/my-components/ui/data-table";
import { DataTablePagination } from "@/my-components/ui/data-table-paginated";
import { getCoreRowModel, useReactTable } from "@tanstack/react-table";
import RiderTrackingMap from "@/modules/delivery/components/map/RiderTrackingMap";
import {
  useGetOnlineRiders,
  useGetAllRiders,
} from "@/modules/delivery/queries/delivery-board.queries";
import { useRiderLocationStream } from "@/modules/delivery/hooks/use-rider-location-stream";
import { useGetAllDeliveryArea } from "@/modules/user/queries/address.queries";
import { mapDeliveryAreasToOptions } from "@/utils/select-options.utils";
import type { OnlineRider } from "@/modules/delivery/types/delivery-board.types";
import { RiderStatCard } from "@/modules/delivery/components/cards/RiderStatCard";
import {
  RiderTrackingFilterSchema,
  type RiderTrackingFilterValues,
} from "@/modules/delivery/delivery.schema";
import {
  getRiderDisplayName,
  getShiftDuration,
  getTimeSinceUpdate,
} from "@/modules/delivery/utils/delivery.utils";
import { riderRosterColumns } from "@/modules/delivery/components/table/rider-roster.columns";

export default function RiderTrackingPage() {
  const [selectedRider, setSelectedRider] = useState<OnlineRider | null>(null);

  // Roster table state
  const [rosterPageIndex, setRosterPageIndex] = useState(0);
  const [rosterPageSize, setRosterPageSize] = useState(10);

  const form = useForm<RiderTrackingFilterValues>({
    resolver: zodResolver(RiderTrackingFilterSchema),
    defaultValues: {
      deliveryArea: "all",
    },
  });

  const { control, watch } = form;
  const deliveryArea = watch("deliveryArea");

  const { data: deliveryAreas } = useGetAllDeliveryArea();
  const deliveryAreaOptions = useMemo(
    () => [
      { value: "all", label: "All Areas" },
      ...mapDeliveryAreasToOptions(deliveryAreas),
    ],
    [deliveryAreas],
  );

  const filterDeliveryArea = deliveryArea === "all" ? undefined : deliveryArea;

  const {
    data: onlineRidersData,
    isLoading,
    refetch,
    isFetching,
  } = useGetOnlineRiders(
    filterDeliveryArea ? { deliveryArea: filterDeliveryArea } : undefined,
  );

  const {
    data: allRidersData,
    isLoading: isRosterLoading,
    isError: isRosterError,
  } = useGetAllRiders();

  const { isConnected, onlineRiders: sseRiders } =
    useRiderLocationStream(onlineRidersData);

  const onlineRiders = useMemo(() => {
    if (filterDeliveryArea) {
      return sseRiders.filter((rider) =>
        rider.deliveryAreas.includes(filterDeliveryArea),
      );
    }
    return sseRiders;
  }, [sseRiders, filterDeliveryArea]);

  const handleRiderClick = (rider: OnlineRider) => {
    if (selectedRider?._id === rider._id) {
      setSelectedRider(null);
    } else {
      setSelectedRider(rider);
    }
  };

  const allRiders = useMemo(() => allRidersData?.riders ?? [], [allRidersData]);

  const paginatedRiders = useMemo(() => {
    const start = rosterPageIndex * rosterPageSize;
    return allRiders.slice(start, start + rosterPageSize);
  }, [allRiders, rosterPageIndex, rosterPageSize]);

  const rosterTable = useReactTable({
    data: paginatedRiders,
    columns: riderRosterColumns,
    pageCount: Math.ceil(allRiders.length / rosterPageSize),
    state: {
      pagination: { pageIndex: rosterPageIndex, pageSize: rosterPageSize },
    },
    manualPagination: true,
    getCoreRowModel: getCoreRowModel(),
    onPaginationChange: (updater) => {
      const newState =
        typeof updater === "function"
          ? updater({ pageIndex: rosterPageIndex, pageSize: rosterPageSize })
          : updater;
      setRosterPageIndex(newState.pageIndex);
      setRosterPageSize(newState.pageSize);
    },
  });

  return (
    <div className="flex flex-col gap-6">
      <Helmet>
        <title>Rider Tracking | MTG Meal</title>
      </Helmet>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div></div>
        <div className="flex items-center gap-3">
          {/* SSE Connection Status */}
          <div className="flex items-center gap-2 text-sm">
            <span
              className={`w-2 h-2 rounded-full ${isConnected ? "bg-green-500 animate-pulse" : "bg-gray-400"}`}
            />
            <span className="text-muted-foreground">
              {isConnected ? "Live" : "Connecting..."}
            </span>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            disabled={isFetching}
          >
            <RefreshCw
              className={`h-4 w-4 mr-2 ${isFetching ? "animate-spin" : ""}`}
            />
            Refresh
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-24">
        <RiderStatCard
          title="Online Riders"
          value={onlineRiders.length}
          subtitle="Currently on shift"
          icon={Users}
        />

        <RiderStatCard
          title="Tracking Active"
          value={onlineRiders.filter((r) => r.currentLocation).length}
          subtitle="With valid location"
          icon={Navigation}
        />
        <RiderStatCard
          title="Coverage Areas"
          value={new Set(onlineRiders.flatMap((r) => r.deliveryAreas)).size}
          subtitle="Areas with riders"
          icon={MapPin}
        />
      </div>

      {/* Filter */}
      <div className="flex gap-4">
        <SelectField
          name="deliveryArea"
          label="Filter by Delivery Area"
          placeholder="All Areas"
          control={control}
          options={deliveryAreaOptions}
          width="w-full md:w-[240px]"
          isClearable
        />
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map */}
        <div className="lg:col-span-2">
          <Card className="h-[600px]">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Live Map
              </CardTitle>
            </CardHeader>
            <CardContent className="h-[calc(100%-60px)]">
              {isLoading ? (
                <div className="h-full flex items-center justify-center">
                  <RefreshCw className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : (
                <RiderTrackingMap
                  riders={onlineRiders}
                  selectedRiderId={selectedRider?._id}
                  onRiderClick={handleRiderClick}
                  className="h-full"
                />
              )}
            </CardContent>
          </Card>
        </div>

        {/* Rider List */}
        <div className="lg:col-span-1">
          <Card className="h-[600px] flex flex-col">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <Users className="h-5 w-5" />
                Online Riders ({onlineRiders.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-auto">
              {onlineRiders.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-4">
                  <Users className="h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">No riders online</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Riders will appear here when they start their shift
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {onlineRiders.map((rider) => (
                    <div
                      key={rider._id}
                      onClick={() => handleRiderClick(rider)}
                      className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                        selectedRider?._id === rider._id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50 hover:bg-muted/50"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                          <span className="font-medium text-sm">
                            {getRiderDisplayName(rider)}
                          </span>
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          <Clock className="h-3 w-3 mr-1" />
                          {getShiftDuration(rider.trackingStartedAt)}
                        </Badge>
                      </div>

                      <div className="mt-2 space-y-1">
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          <span>{rider.deliveryAreas.join(", ")}</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <RefreshCw className="h-3 w-3" />
                          <span>
                            Updated{" "}
                            {getTimeSinceUpdate(rider.lastLocationUpdate)}
                          </span>
                        </div>
                        {rider.currentLocation?.speed != null &&
                          rider.currentLocation.speed > 0 && (
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Navigation className="h-3 w-3" />
                              <span>
                                {Math.round(rider.currentLocation.speed * 3.6)}{" "}
                                km/h
                              </span>
                            </div>
                          )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* All Riders Roster Table */}
      <div className="flex flex-col gap-24">
        <div className="flex justify-between items-center">
          <div className="flex flex-col gap">
            <h2 className="font-display text-accent">Rider Roster</h2>
            <p className="font-body text-2xl">{allRiders.length}</p>
          </div>
        </div>

        <div className="space-y-3">
          <DataTable
            table={rosterTable}
            isLoading={isRosterLoading}
            isError={isRosterError}
            errorMessage="Failed to load riders."
            noDataMessage="No riders found."
          />
          <DataTablePagination table={rosterTable} showSelected={false} />
        </div>
      </div>
    </div>
  );
}
