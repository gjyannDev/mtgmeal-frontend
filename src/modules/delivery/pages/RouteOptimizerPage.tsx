import { Helmet } from "react-helmet-async";
import { useState, useMemo, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { getCoreRowModel, useReactTable } from "@tanstack/react-table";
import {
  Loader2,
  Printer,
  RefreshCw,
  Route,
  Save,
  UserPlus,
  AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SelectField } from "@/my-components/form/SelectField";
import { DateSelectField } from "@/my-components/date/DateSelectField";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CustomDialog } from "@/my-components/dialog/CustomDialog";
import { GeneratingOverlay } from "@/my-components/ui/generating-overlay";
import DeliveryMap from "@/modules/delivery/components/map/DeliveryMap";
import { SortableDataTable } from "@/my-components/ui/sortable-data-table";
import { routeOptimizerColumns } from "@/modules/delivery/components/table/route-optimizer.columns";
import AssignRiderModal from "@/modules/delivery/components/modals/AssignRiderModal";
import {
  useGetTasksForRouteOptimizer,
  useUpdateTaskSequences,
  useGetAvailableRidersOptions,
  useDownloadLabelsPdf,
} from "@/modules/delivery/queries/delivery-board.queries";
import { useGetAllDeliveryArea } from "@/modules/user/queries/address.queries";
import { mapDeliveryAreasToOptions } from "@/utils/select-options.utils";
import { formatDate, isPastDate } from "@/utils/date.utils";
import type {
  DeliveryTask,
  RouteOptimizerFilterFormValues,
} from "@/modules/delivery/types/delivery-board.types";
import { RouteOptimizerFilterSchema } from "@/modules/delivery/delivery.schema";
import { useMutationCallbacks } from "@/hooks/use-mutation-callbacks";
import { useRouteOptimizer } from "@/modules/delivery/hooks/use-route-optimizer";

const DELIVERY_WINDOWS = [
  { value: "AM", label: "AM (Morning)" },
  { value: "PM", label: "PM (Afternoon)" },
];

const DEPOT_COORDINATES = {
  latitude: 14.574282,
  longitude: 121.043973,
};

export default function RouteOptimizerPage() {
  // Local state
  const [localTasks, setLocalTasks] = useState<DeliveryTask[]>([]);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [isGenerateLabelOpen, setIsGenerateLabelOpen] = useState(false);

  // Form setup
  const form = useForm<RouteOptimizerFilterFormValues>({
    resolver: zodResolver(RouteOptimizerFilterSchema),
    defaultValues: {
      deliveryDate: formatDate(new Date()),
      deliveryArea: "",
      deliveryWindow: "",
    },
  });

  const { control, watch, formState, getValues, trigger } = form;
  const filters = watch();
  const filtersValid =
    !!filters.deliveryDate &&
    !!filters.deliveryArea &&
    !!filters.deliveryWindow;
  const isDeliveryDatePast = isPastDate(filters.deliveryDate);

  // Queries
  const { data: deliveryAreas } = useGetAllDeliveryArea();
  const deliveryAreaOptions = mapDeliveryAreasToOptions(deliveryAreas);

  const { data: riderOptions } = useGetAvailableRidersOptions({
    deliveryArea: filters.deliveryArea,
    deliveryWindow: filters.deliveryWindow,
    isActive: true,
  });

  const { refetch: refetchTasks, isFetching } = useGetTasksForRouteOptimizer(
    {
      deliveryDate: filters.deliveryDate,
      deliveryArea: filters.deliveryArea,
      deliveryWindow: filters.deliveryWindow,
    },
    // Keep enabled as just filtersValid - don't disable during loading
    filtersValid,
  );

  // Mutations
  const { buildCallbacks } = useMutationCallbacks({ entityName: "Tasks" });
  const { buildCallbacks: buildLabelCallbacks } = useMutationCallbacks({
    entityName: "Labels",
    onClose: () => setIsGenerateLabelOpen(false),
  });

  const { mutate: updateSequences, isPending: isUpdating } =
    useUpdateTaskSequences();
  const { mutate: generateLabel, isPending: isGeneratingLabel } =
    useDownloadLabelsPdf();

  // Computed values
  const tasksWithCoordinates = useMemo(
    () =>
      localTasks.filter(
        (t) =>
          t.coordinates?.latitude != null && t.coordinates?.longitude != null,
      ),
    [localTasks],
  );

  const tasksWithoutCoordinates = useMemo(
    () =>
      localTasks.filter(
        (t) =>
          t.coordinates?.latitude == null || t.coordinates?.longitude == null,
      ),
    [localTasks],
  );

  // Route optimizer hook (Nearest Neighbor algorithm)
  const {
    optimizeRoute,
    canOptimize,
    currentDistance: totalDistance,
  } = useRouteOptimizer({
    tasks: tasksWithCoordinates,
    depot: DEPOT_COORDINATES,
  });

  // TanStack Table for sortable tasks
  const sortableTasksTable = useReactTable({
    data: tasksWithCoordinates,
    columns: routeOptimizerColumns,
    getCoreRowModel: getCoreRowModel(),
    getRowId: (row) => row._id,
  });

  // Handlers
  const handleLoadTasks = useCallback(async () => {
    const isValid = await trigger();
    if (!isValid) return;

    setHasUnsavedChanges(false);

    const result = await refetchTasks();
    if (result.data) {
      // Merge both lists and sort by existing sequence or creation order
      const allTasks = [
        ...result.data.tasksWithCoordinates,
        ...result.data.tasksWithoutCoordinates,
      ].sort((a, b) => (a.routeSequence ?? 999) - (b.routeSequence ?? 999));

      // Assign sequence numbers if not present
      const tasksWithSequence = allTasks.map((task, index) => ({
        ...task,
        routeSequence: task.routeSequence ?? index + 1,
      }));

      setLocalTasks(tasksWithSequence);
    }
  }, [refetchTasks, trigger]);

  const handleReorder = useCallback(
    (reorderedTasks: DeliveryTask[]) => {
      // Update sequence numbers for reordered tasks
      const reorderedWithSequence = reorderedTasks.map((task, index) => ({
        ...task,
        routeSequence: index + 1,
      }));

      // Preserve tasks without coordinates (they stay at the end)
      const reorderedIds = new Set(reorderedWithSequence.map((t) => t._id));
      const preservedTasks = localTasks
        .filter((t) => !reorderedIds.has(t._id))
        .map((task, index) => ({
          ...task,
          routeSequence: reorderedWithSequence.length + index + 1,
        }));

      // Merge: reordered tasks first, then preserved tasks
      setLocalTasks([...reorderedWithSequence, ...preservedTasks]);
      setHasUnsavedChanges(true);
    },
    [localTasks],
  );

  const handleSaveSequence = useCallback(() => {
    if (!hasUnsavedChanges || localTasks.length === 0) return;

    const sequences = localTasks.map((task) => ({
      taskId: task._id,
      routeSequence: task.routeSequence ?? 1,
    }));

    updateSequences(
      { sequences },
      buildCallbacks("update", "Route sequence", {
        onSuccess: () => {
          setHasUnsavedChanges(false);
        },
      }),
    );
  }, [hasUnsavedChanges, localTasks, updateSequences, buildCallbacks]);

  const handleOpenAssignModal = useCallback(async () => {
    // Save sequence first if there are unsaved changes
    if (hasUnsavedChanges && localTasks.length > 0) {
      const sequences = localTasks.map((task) => ({
        taskId: task._id,
        routeSequence: task.routeSequence ?? 1,
      }));

      updateSequences(
        { sequences },
        buildCallbacks("update", "Route sequence", {
          onSuccess: () => {
            setHasUnsavedChanges(false);
            setIsAssignModalOpen(true);
          },
        }),
      );
    } else {
      setIsAssignModalOpen(true);
    }
  }, [hasUnsavedChanges, localTasks, updateSequences, buildCallbacks]);

  const handleCloseAssignModal = useCallback(() => {
    setIsAssignModalOpen(false);
    handleLoadTasks();
  }, [handleLoadTasks]);

  // Computed values for the assign modal
  const pendingTasks = useMemo(
    () => localTasks.filter((t) => t.taskStatus === "pending"),
    [localTasks],
  );

  const assignedTasks = useMemo(
    () => localTasks.filter((t) => t.taskStatus === "assigned"),
    [localTasks],
  );

  const pendingTaskIds = useMemo(
    () => pendingTasks.map((t) => t._id),
    [pendingTasks],
  );

  const pendingTaskSequences = useMemo(
    () =>
      pendingTasks.map((task) => ({
        taskId: task._id,
        routeSequence: task.routeSequence ?? 1,
      })),
    [pendingTasks],
  );

  const handleOptimizeRoute = useCallback(() => {
    const optimized = optimizeRoute();

    // Preserve tasks without coordinates at the end
    const optimizedIds = new Set(optimized.map((t) => t._id));
    const preserved = localTasks
      .filter((t) => !optimizedIds.has(t._id))
      .map((task, index) => ({
        ...task,
        routeSequence: optimized.length + index + 1,
      }));

    setLocalTasks([...optimized, ...preserved]);
    setHasUnsavedChanges(true);
  }, [optimizeRoute, localTasks]);

  const handleTaskSelect = useCallback((task: DeliveryTask) => {
    setSelectedTaskId((prev) => (prev === task._id ? null : task._id));
  }, []);

  const handleOnClickGenerateLabel = useCallback(async () => {
    const isValid = await trigger();
    if (!isValid) return;
    setIsGenerateLabelOpen(true);
  }, [trigger]);

  const handleGenerateLabel = useCallback(() => {
    const values = getValues();
    generateLabel(
      {
        deliveryDate: values.deliveryDate,
        deliveryArea: values.deliveryArea,
        deliveryWindow: values.deliveryWindow,
      },
      buildLabelCallbacks("Created", assignedTasks.length.toString()),
    );
  }, [generateLabel, getValues, buildLabelCallbacks, assignedTasks.length]);

  return (
    <div className="flex flex-col gap-28 py-24">
      <GeneratingOverlay
        isGenerating={isGeneratingLabel}
        message="Generating Delivery Labels..."
        description="Please wait while we prepare the label PDF."
      />
      <Helmet>
        <title>Route Optimizer | MTG Meal</title>
      </Helmet>
      {/* Filter Bar */}
      <Card className="overflow-hidden">
        <CardContent className="py-5 px-5 sm:py-6 sm:px-6">
          <div className="flex flex-col gap-5">
            {/* Row 1: Filters */}
            <div className="flex flex-col gap-32 md:gap-24 sm:flex-row sm:flex-wrap sm:items-end sm:gap-6">
              <div className="flex flex-col gap-1 w-full sm:w-auto">
                <DateSelectField
                  control={control}
                  name="deliveryDate"
                  label="Delivery Date"
                  error={formState.errors.deliveryDate?.message}
                />
                {isDeliveryDatePast && (
                  <p className="flex items-center gap-1 text-xs text-amber-600">
                    <AlertTriangle className="h-3 w-3 shrink-0" />
                    Viewing a past date — saving sequence is disabled.
                  </p>
                )}
              </div>

              <div className="flex flex-col md:flex-row gap-3 w-full sm:w-auto">
                <div className="flex-1 sm:flex-none">
                  <SelectField
                    control={control}
                    name="deliveryArea"
                    label="Delivery Area"
                    placeholder="Select area"
                    options={deliveryAreaOptions}
                    error={formState.errors.deliveryArea?.message}
                    fullWidth
                    isClearable
                  />
                </div>

                <div className="flex-1 sm:flex-none">
                  <SelectField
                    control={control}
                    name="deliveryWindow"
                    label="Delivery Window"
                    placeholder="Select window"
                    options={DELIVERY_WINDOWS}
                    error={formState.errors.deliveryWindow?.message}
                    fullWidth
                    isClearable
                  />
                </div>
              </div>
            </div>

            {/* Row 2: Actions */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              {/* Left actions */}
              <div className="flex flex-col md:flex-row gap-3">
                <Button
                  onClick={handleLoadTasks}
                  disabled={!filtersValid || isFetching}
                  className="flex-1 sm:flex-none"
                >
                  {isFetching ? (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <RefreshCw className="h-4 w-4 mr-2" />
                  )}
                  Load Tasks
                </Button>

                <Button
                  variant="outline"
                  onClick={handleOptimizeRoute}
                  disabled={!canOptimize || isDeliveryDatePast}
                  className="flex-1 sm:flex-none"
                >
                  <Route className="h-4 w-4 mr-2" />
                  Optimize Route
                </Button>
              </div>

              {/* Right actions */}
              <div className="flex flex-wrap gap-3">
                <Button
                  variant="outline"
                  onClick={handleSaveSequence}
                  disabled={
                    !hasUnsavedChanges ||
                    isUpdating ||
                    localTasks.length === 0 ||
                    isDeliveryDatePast
                  }
                  className="flex-1 sm:flex-none"
                >
                  {isUpdating ? (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <Save className="h-4 w-4 mr-2" />
                  )}
                  Save Sequence
                </Button>

                <Button
                  variant="outline"
                  onClick={handleOnClickGenerateLabel}
                  disabled={assignedTasks.length === 0 || isGeneratingLabel}
                  className="flex-1 sm:flex-none"
                >
                  {isGeneratingLabel ? (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <Printer className="h-4 w-4 mr-2" />
                  )}
                  Generate Labels
                </Button>

                <Button
                  onClick={handleOpenAssignModal}
                  disabled={pendingTasks.length === 0}
                  className="w-full sm:w-auto"
                >
                  <UserPlus className="h-4 w-4 mr-2" />
                  Assign Rider
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Content */}
      <div className="flex flex-col gap-24 min-h-0">
        {/* Map Panel */}
        <div className="lg:col-span-2">
          <Card className="h-full flex flex-col">
            <CardHeader className="py-3">
              <div className="flex items-center justify-between gap-16">
                <CardTitle className="text-base">Route Map</CardTitle>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span>{tasksWithCoordinates.length} stops</span>
                  <Separator orientation="vertical" className="h-4" />
                  <span>~{totalDistance.toFixed(1)} km total</span>
                  <Separator orientation="vertical" className="h-4" />
                  <span>
                    ~
                    {Math.ceil(
                      totalDistance * 3 + tasksWithCoordinates.length * 5,
                    )}{" "}
                    min
                  </span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-1 p-16">
              <DeliveryMap
                tasks={tasksWithCoordinates}
                selectedTaskId={selectedTaskId}
                onTaskClick={handleTaskSelect}
                showRoute={true}
                className="h-full"
              />
            </CardContent>
          </Card>
        </div>

        {/* Task List Panel */}
        <div className="flex flex-col gap-4 min-h-0">
          {/* Tasks with coordinates */}
          <Card className="flex-1 flex flex-col min-h-0">
            <CardHeader className="py-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Delivery Stops</CardTitle>
                {hasUnsavedChanges && (
                  <span className="text-xs text-amber-600 bg-amber-50 px-2 py-0.5 rounded">
                    Unsaved changes
                  </span>
                )}
              </div>
            </CardHeader>
            <CardContent className="flex-1 overflow-hidden p-16">
              <div className="h-full overflow-auto">
                <SortableDataTable
                  table={sortableTasksTable}
                  data={tasksWithCoordinates}
                  onReorder={handleReorder}
                  selectedRowId={selectedTaskId}
                  onRowClick={handleTaskSelect}
                  noDataMessage="No delivery tasks found. Create tasks first or adjust your filters."
                />
              </div>
            </CardContent>
          </Card>

          {/* Tasks without coordinates */}
          {tasksWithoutCoordinates.length > 0 && (
            <Card className="border-amber-200 bg-amber-50/50">
              <CardHeader className="py-3">
                <CardTitle className="text-base flex items-center gap-2 text-amber-800">
                  <AlertTriangle className="h-4 w-4" />
                  Missing Coordinates ({tasksWithoutCoordinates.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-4 pt-0">
                <p className="text-xs text-amber-700 mb-2">
                  These tasks cannot be shown on the map. Update addresses to
                  include coordinates.
                </p>
                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {tasksWithoutCoordinates.map((task) => (
                    <div
                      key={task._id}
                      className="text-xs p-2 bg-white rounded border border-amber-200"
                    >
                      {task.customerName || task.addressLine || "Unknown"}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Generate Label Dialog */}
      <CustomDialog
        open={isGenerateLabelOpen}
        onOpenChange={setIsGenerateLabelOpen}
        title="Generate Labels with QR Code"
        description={`Generate labels for ${assignedTasks.length} assigned task${assignedTasks.length > 1 ? "s" : ""}. Make sure route sequence is saved before generating.`}
        confirmText="Generate"
        cancelText="Cancel"
        variant="default"
        onConfirm={handleGenerateLabel}
      />

      {/* Assign Rider Modal */}
      <Dialog open={isAssignModalOpen} onOpenChange={setIsAssignModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Assign Rider</DialogTitle>
            <DialogDescription>
              Select a rider to assign to {pendingTasks.length} pending task(s).
              The route sequence will be saved automatically.
            </DialogDescription>
          </DialogHeader>

          <AssignRiderModal
            riders={riderOptions ?? []}
            deliveryDate={filters.deliveryDate}
            deliveryArea={filters.deliveryArea}
            deliveryWindow={filters.deliveryWindow}
            onClose={handleCloseAssignModal}
            mode="assign-only"
            taskIds={pendingTaskIds}
            sequences={pendingTaskSequences}
            pendingTaskCount={pendingTasks.length}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
