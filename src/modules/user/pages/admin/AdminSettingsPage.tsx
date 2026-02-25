import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CustomDialog } from "@/my-components/dialog/CustomDialog";
import { useMutationCallbacks } from "@/hooks/use-mutation-callbacks";
import { TextField } from "@/my-components/form/TextField";
import { TextAreaField } from "@/my-components/form/TextAreaField";
import { useAuthUserStore } from "@/modules/user/stores/user.stores";
import {
  Building2,
  Clock,
  Loader2,
  MapPin,
  Pencil,
  Plus,
  Settings,
  Trash2,
  Users,
} from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  useCreateDeliveryArea,
  useDeleteDeliveryArea,
  useGetAppSettings,
  useGetDeliveryAreas,
  useUpdateBusinessHours,
  useUpdateBusinessInfo,
  useUpdateDeliveryArea,
  useUpdateSubscriptionSettings,
} from "../../queries/app-settings.queries";
import {
  BusinessHoursSchema,
  BusinessInfoSchema,
  CreateDeliveryAreaSchema,
  SubscriptionSettingsSchema,
  UpdateDeliveryAreaSchema,
  type BusinessHoursFormValue,
  type BusinessInfoFormValue,
  type CreateDeliveryAreaFormValue,
  type SubscriptionSettingsFormValue,
  type UpdateDeliveryAreaFormValue,
} from "../../schemas/app-settings.schema";
import type { DayName, DeliveryArea } from "../../types/app-settings.types";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Checkbox } from "@/components/ui/checkbox";
import { tabTriggerClass } from "@/constants/classNames";

const DAY_LABELS: Record<DayName, string> = {
  monday: "Monday",
  tuesday: "Tuesday",
  wednesday: "Wednesday",
  thursday: "Thursday",
  friday: "Friday",
  saturday: "Saturday",
  sunday: "Sunday",
};

const DAYS: DayName[] = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
];

export default function AdminSettingsPage() {
  const { user } = useAuthUserStore();
  const isKitchen = user?.role === "kitchen";
  const [activeTab, setActiveTab] = useState(
    isKitchen ? "delivery" : "subscription",
  );

  // Queries
  const { data: settings, isLoading: settingsLoading } = useGetAppSettings();
  const { data: deliveryAreas = [], isLoading: areasLoading } =
    useGetDeliveryAreas();

  // Mutations
  const updateSubscription = useUpdateSubscriptionSettings();
  const updateBusinessHours = useUpdateBusinessHours();
  const updateBusinessInfo = useUpdateBusinessInfo();
  const createDeliveryArea = useCreateDeliveryArea();
  const updateDeliveryArea = useUpdateDeliveryArea();
  const deleteDeliveryArea = useDeleteDeliveryArea();

  // Mutation callbacks
  const { buildCallbacks } = useMutationCallbacks({
    entityName: "Settings",
  });

  // Dialogs state
  const [createAreaOpen, setCreateAreaOpen] = useState(false);
  const [editAreaOpen, setEditAreaOpen] = useState(false);
  const [deleteAreaOpen, setDeleteAreaOpen] = useState(false);
  const [selectedArea, setSelectedArea] = useState<DeliveryArea | null>(null);

  // ==================== SUBSCRIPTION SETTINGS ====================
  const subscriptionForm = useForm<SubscriptionSettingsFormValue>({
    resolver: zodResolver(SubscriptionSettingsSchema),
    values: settings?.subscriptionSettings ?? {
      maxActiveSubscriptionsPerWeek: 500,
      allowNewSubscriptions: true,
      subscriptionCutoffTime: "03:00",
    },
  });

  const handleSubscriptionSubmit = (data: SubscriptionSettingsFormValue) => {
    updateSubscription.mutate(
      data,
      buildCallbacks("update", "Subscription settings"),
    );
  };

  // ==================== BUSINESS HOURS ====================
  const businessHoursForm = useForm<BusinessHoursFormValue>({
    resolver: zodResolver(BusinessHoursSchema),
    values: settings?.businessHours ?? {
      monday: { isOpen: true, slots: [{ open: "08:00", close: "17:00" }] },
      tuesday: { isOpen: true, slots: [{ open: "08:00", close: "17:00" }] },
      wednesday: { isOpen: true, slots: [{ open: "08:00", close: "17:00" }] },
      thursday: { isOpen: true, slots: [{ open: "08:00", close: "17:00" }] },
      friday: { isOpen: true, slots: [{ open: "08:00", close: "17:00" }] },
      saturday: { isOpen: false, slots: [] },
      sunday: { isOpen: false, slots: [] },
    },
  });

  const handleBusinessHoursSubmit = (data: BusinessHoursFormValue) => {
    updateBusinessHours.mutate(
      data,
      buildCallbacks("update", "Business hours"),
    );
  };

  // ==================== BUSINESS INFO ====================
  const businessInfoForm = useForm<BusinessInfoFormValue>({
    resolver: zodResolver(BusinessInfoSchema),
    values: settings?.businessInfo
      ? {
          businessName: settings.businessInfo.businessName,
          address: settings.businessInfo.address,
          city: settings.businessInfo.city,
          state: settings.businessInfo.state,
          postalCode: settings.businessInfo.postalCode,
          country: settings.businessInfo.country,
          phoneNumber: settings.businessInfo.phoneNumber,
          email: settings.businessInfo.email,
          website: settings.businessInfo.website ?? "",
          description: settings.businessInfo.description ?? "",
        }
      : {
          businessName: "MTG Meal",
          address: "",
          city: "",
          state: "",
          postalCode: "",
          country: "Philippines",
          phoneNumber: "",
          email: "",
          website: "",
          description: "",
        },
  });

  const handleBusinessInfoSubmit = (data: BusinessInfoFormValue) => {
    updateBusinessInfo.mutate(data, buildCallbacks("update", "Business info"));
  };

  // ==================== DELIVERY AREA ====================
  const createAreaForm = useForm<CreateDeliveryAreaFormValue>({
    resolver: zodResolver(CreateDeliveryAreaSchema),
    defaultValues: {
      areaName: "",
      deliveryFee: 0,
    },
  });

  const editAreaForm = useForm<UpdateDeliveryAreaFormValue>({
    resolver: zodResolver(UpdateDeliveryAreaSchema),
    values: selectedArea
      ? {
          areaName: selectedArea.areaName,
          deliveryFee: selectedArea.deliveryFee,
        }
      : { areaName: "", deliveryFee: 0 },
  });

  const handleCreateArea = (data: CreateDeliveryAreaFormValue) => {
    createDeliveryArea.mutate(
      data,
      buildCallbacks("create", "Delivery area", {
        onSuccess: () => {
          setCreateAreaOpen(false);
          createAreaForm.reset();
        },
      }),
    );
  };

  const handleEditArea = (data: UpdateDeliveryAreaFormValue) => {
    if (!selectedArea) return;
    updateDeliveryArea.mutate(
      { areaId: selectedArea._id, data },
      buildCallbacks("update", "Delivery area", {
        onSuccess: () => {
          setEditAreaOpen(false);
          setSelectedArea(null);
        },
      }),
    );
  };

  const handleDeleteArea = () => {
    if (!selectedArea) return;
    deleteDeliveryArea.mutate(
      selectedArea._id,
      buildCallbacks("delete", "Delivery area", {
        onSuccess: () => {
          setDeleteAreaOpen(false);
          setSelectedArea(null);
        },
      }),
    );
  };

  const openEditArea = (area: DeliveryArea) => {
    setSelectedArea(area);
    setEditAreaOpen(true);
  };

  const openDeleteArea = (area: DeliveryArea) => {
    setSelectedArea(area);
    setDeleteAreaOpen(true);
  };

  if (settingsLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="flex gap-24 bg-transparent justify-between border-none shadow-none p-0 ">
          {!isKitchen && (
            <TabsTrigger
              value="subscription"
              className={`gap-2 ${tabTriggerClass}`}
            >
              <Users className="h-4 w-4" />
              Subscriptions
            </TabsTrigger>
          )}
          <TabsTrigger value="delivery" className={`gap-2 ${tabTriggerClass}`}>
            <MapPin className="h-4 w-4" />
            Delivery Areas
          </TabsTrigger>
          <TabsTrigger value="hours" className={`gap-2 ${tabTriggerClass}`}>
            <Clock className="h-4 w-4" />
            Business Hours
          </TabsTrigger>
          <TabsTrigger value="info" className={`gap-2 ${tabTriggerClass}`}>
            <Building2 className="h-4 w-4" />
            Business Info
          </TabsTrigger>
        </TabsList>

        {/* Subscription Settings Tab */}
        <TabsContent value="subscription" className="mt-4.5">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Subscription Settings
              </CardTitle>
              <CardDescription>
                Configure subscription limits and availability.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...subscriptionForm}>
                <form
                  onSubmit={subscriptionForm.handleSubmit(
                    handleSubscriptionSubmit,
                  )}
                  className="space-y-6"
                >
                  <div className="max-w-xs">
                    <TextField
                      name="maxActiveSubscriptionsPerWeek"
                      label="Max Active Subscriptions Per Week"
                      type="number"
                      register={subscriptionForm.register}
                      registerOptions={{ valueAsNumber: true }}
                      error={
                        subscriptionForm.formState.errors
                          .maxActiveSubscriptionsPerWeek?.message
                      }
                      placeholder="500"
                    />
                    <p className="text-sm text-muted-foreground mt-2">
                      The maximum number of active subscriptions allowed per
                      week.
                    </p>
                  </div>

                  <FormField
                    control={subscriptionForm.control}
                    name="allowNewSubscriptions"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4 max-w-md">
                        <div className="space-y-0.5">
                          <FormLabel className="text-base">
                            Allow New Subscriptions
                          </FormLabel>
                          <FormDescription>
                            Enable or disable new subscription sign-ups.
                          </FormDescription>
                        </div>
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />

                  <div className="max-w-xs">
                    <TextField
                      name="subscriptionCutoffTime"
                      label="Subscription Cutoff Time"
                      type="time"
                      register={subscriptionForm.register}
                      error={
                        subscriptionForm.formState.errors.subscriptionCutoffTime
                          ?.message
                      }
                      placeholder="03:00"
                    />
                    <p className="text-sm text-muted-foreground mt-2">
                      The cutoff time on Monday after which customers can no
                      longer subscribe for that week (e.g., 03:00 means 3:00
                      AM).
                    </p>
                  </div>

                  <Button
                    type="submit"
                    disabled={updateSubscription.isPending}
                    size="sm"
                  >
                    {updateSubscription.isPending && (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    )}
                    Save Changes
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Delivery Areas Tab */}
        <TabsContent value="delivery" className="mt-6">
          <Card>
            <CardHeader className="flex-row items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Delivery Areas
                </CardTitle>
                <CardDescription>
                  Manage delivery areas and their fees.
                </CardDescription>
              </div>
              <Button onClick={() => setCreateAreaOpen(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Add Area
              </Button>
            </CardHeader>
            <CardContent>
              {areasLoading ? (
                <div className="flex h-32 items-center justify-center">
                  <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                </div>
              ) : deliveryAreas.length === 0 ? (
                <div className="flex h-32 flex-col items-center justify-center text-center">
                  <MapPin className="h-8 w-8 text-muted-foreground" />
                  <p className="mt-2 text-sm text-muted-foreground">
                    No delivery areas configured yet.
                  </p>
                </div>
              ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {deliveryAreas.map((area) => (
                    <div
                      key={area._id}
                      className="flex items-center justify-between rounded-lg border p-4"
                    >
                      <div>
                        <p className="font-medium">{area.areaName}</p>
                        <p className="text-sm text-muted-foreground">
                          ₱{area.deliveryFee.toFixed(2)}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => openEditArea(area)}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => openDeleteArea(area)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Business Hours Tab */}
        <TabsContent value="hours" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Business Hours
              </CardTitle>
              <CardDescription>
                Set your operating hours for each day of the week.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...businessHoursForm}>
                <form
                  onSubmit={businessHoursForm.handleSubmit(
                    handleBusinessHoursSubmit,
                  )}
                  className="space-y-6"
                >
                  <div className="space-y-4">
                    {DAYS.map((day) => (
                      <div
                        key={day}
                        className="flex flex-col gap-4 rounded-lg border p-4 sm:flex-row sm:items-center"
                      >
                        <div className="flex min-w-120 items-center gap-3">
                          <FormField
                            control={businessHoursForm.control}
                            name={`${day}.isOpen`}
                            render={({ field }) => (
                              <FormItem className="flex items-center gap-2 space-y-0">
                                <FormControl>
                                  <Checkbox
                                    checked={field.value}
                                    onCheckedChange={field.onChange}
                                  />
                                </FormControl>
                                <FormLabel className="font-medium">
                                  {DAY_LABELS[day]}
                                </FormLabel>
                              </FormItem>
                            )}
                          />
                        </div>
                        {businessHoursForm.watch(`${day}.isOpen`) && (
                          <div className="flex flex-1 items-center gap-4">
                            <div className="flex-1">
                              <TextField
                                name={`${day}.slots.0.open`}
                                label="Open"
                                type="time"
                                register={businessHoursForm.register}
                                error={
                                  businessHoursForm.formState.errors[day]
                                    ?.slots?.[0]?.open?.message
                                }
                              />
                            </div>
                            <span className="text-muted-foreground pt-6">
                              to
                            </span>
                            <div className="flex-1">
                              <TextField
                                name={`${day}.slots.0.close`}
                                label="Close"
                                type="time"
                                register={businessHoursForm.register}
                                error={
                                  businessHoursForm.formState.errors[day]
                                    ?.slots?.[0]?.close?.message
                                }
                              />
                            </div>
                          </div>
                        )}
                        {!businessHoursForm.watch(`${day}.isOpen`) && (
                          <p className="text-sm text-muted-foreground">
                            Closed
                          </p>
                        )}
                      </div>
                    ))}
                  </div>

                  <Button
                    type="submit"
                    disabled={updateBusinessHours.isPending}
                    size="sm"
                  >
                    {updateBusinessHours.isPending && (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    )}
                    Save Changes
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Business Info Tab */}
        <TabsContent value="info" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5" />
                Business Information
              </CardTitle>
              <CardDescription>
                Your business details and contact information.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...businessInfoForm}>
                <form
                  onSubmit={businessInfoForm.handleSubmit(
                    handleBusinessInfoSubmit,
                  )}
                  className="space-y-6"
                >
                  <div className="grid gap-6 md:grid-cols-2">
                    <TextField
                      name="businessName"
                      label="Business Name"
                      register={businessInfoForm.register}
                      error={
                        businessInfoForm.formState.errors.businessName?.message
                      }
                      placeholder="MTG Meal"
                    />

                    <TextField
                      name="email"
                      label="Email"
                      type="email"
                      register={businessInfoForm.register}
                      error={businessInfoForm.formState.errors.email?.message}
                      placeholder="contact@mtgmeal.com"
                    />

                    <TextField
                      name="phoneNumber"
                      label="Phone Number"
                      register={businessInfoForm.register}
                      error={
                        businessInfoForm.formState.errors.phoneNumber?.message
                      }
                      placeholder="+63 XXX XXX XXXX"
                    />

                    <TextField
                      name="website"
                      label="Website (Optional)"
                      register={businessInfoForm.register}
                      error={businessInfoForm.formState.errors.website?.message}
                      placeholder="https://mtgmeal.com"
                    />
                  </div>

                  <Separator />

                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="md:col-span-2">
                      <TextField
                        name="address"
                        label="Address"
                        register={businessInfoForm.register}
                        error={
                          businessInfoForm.formState.errors.address?.message
                        }
                        placeholder="123 Main Street"
                      />
                    </div>

                    <TextField
                      name="city"
                      label="City"
                      register={businessInfoForm.register}
                      error={businessInfoForm.formState.errors.city?.message}
                      placeholder="Manila"
                    />

                    <TextField
                      name="state"
                      label="State/Province (Optional)"
                      register={businessInfoForm.register}
                      error={businessInfoForm.formState.errors.state?.message}
                      placeholder="Metro Manila"
                    />

                    <TextField
                      name="postalCode"
                      label="Postal Code"
                      register={businessInfoForm.register}
                      error={
                        businessInfoForm.formState.errors.postalCode?.message
                      }
                      placeholder="1000"
                    />

                    <TextField
                      name="country"
                      label="Country"
                      register={businessInfoForm.register}
                      error={businessInfoForm.formState.errors.country?.message}
                      placeholder="Philippines"
                    />
                  </div>

                  <Separator />

                  <TextAreaField
                    name="description"
                    label="Description (Optional)"
                    register={businessInfoForm.register}
                    error={
                      businessInfoForm.formState.errors.description?.message
                    }
                    placeholder="Brief description of your business..."
                    rows={4}
                  />

                  <Button
                    type="submit"
                    disabled={updateBusinessInfo.isPending}
                    size="sm"
                  >
                    {updateBusinessInfo.isPending && (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    )}
                    Save Changes
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Create Delivery Area Sheet */}
      <Sheet open={createAreaOpen} onOpenChange={setCreateAreaOpen}>
        <SheetContent className="p-16">
          <SheetHeader>
            <SheetTitle>Add Delivery Area</SheetTitle>
            <SheetDescription>
              Create a new delivery area with its associated fee.
            </SheetDescription>
          </SheetHeader>
          <Form {...createAreaForm}>
            <form
              onSubmit={createAreaForm.handleSubmit(handleCreateArea)}
              className="mt-6 space-y-6"
            >
              <TextField
                name="areaName"
                label="Area Name"
                register={createAreaForm.register}
                error={createAreaForm.formState.errors.areaName?.message}
                placeholder="e.g., Makati City"
              />

              <TextField
                name="deliveryFee"
                label="Delivery Fee (₱)"
                type="number"
                register={createAreaForm.register}
                registerOptions={{ valueAsNumber: true }}
                error={createAreaForm.formState.errors.deliveryFee?.message}
                placeholder="0.00"
              />

              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setCreateAreaOpen(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={createDeliveryArea.isPending}
                  className="flex-1"
                >
                  {createDeliveryArea.isPending && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  Create
                </Button>
              </div>
            </form>
          </Form>
        </SheetContent>
      </Sheet>

      {/* Edit Delivery Area Sheet */}
      <Sheet open={editAreaOpen} onOpenChange={setEditAreaOpen}>
        <SheetContent className="p-16">
          <SheetHeader>
            <SheetTitle>Edit Delivery Area</SheetTitle>
            <SheetDescription>
              Update the delivery area details.
            </SheetDescription>
          </SheetHeader>
          <Form {...editAreaForm}>
            <form
              onSubmit={editAreaForm.handleSubmit(handleEditArea)}
              className="mt-6 space-y-6"
            >
              <TextField
                name="areaName"
                label="Area Name"
                register={editAreaForm.register}
                error={editAreaForm.formState.errors.areaName?.message}
                placeholder="e.g., Makati City"
              />

              <TextField
                name="deliveryFee"
                label="Delivery Fee (₱)"
                type="number"
                register={editAreaForm.register}
                registerOptions={{ valueAsNumber: true }}
                error={editAreaForm.formState.errors.deliveryFee?.message}
                placeholder="0.00"
              />

              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setEditAreaOpen(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={updateDeliveryArea.isPending}
                  className="flex-1"
                >
                  {updateDeliveryArea.isPending && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  Save Changes
                </Button>
              </div>
            </form>
          </Form>
        </SheetContent>
      </Sheet>

      {/* Delete Confirmation Dialog */}
      <CustomDialog
        open={deleteAreaOpen}
        onOpenChange={setDeleteAreaOpen}
        title="Delete Delivery Area"
        description={`Are you sure you want to delete "${selectedArea?.areaName}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="error"
        onConfirm={handleDeleteArea}
        onCancel={() => setDeleteAreaOpen(false)}
      />
    </div>
  );
}
