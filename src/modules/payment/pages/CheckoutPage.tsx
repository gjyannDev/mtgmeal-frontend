import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetTrigger } from "@/components/ui/sheet";
import { useCheckoutSelectionStore } from "@/modules/meal-plans/stores/plan-selection.store";
import AddressDetailsForm from "@/modules/user/components/forms/AddressDetailsForm";
import {
  useGetAllAddress,
  useGetAllDeliveryArea,
  useGetDefaultAddress,
} from "@/modules/user/queries/address.queries";
import {
  DeliveryAreaSchema,
  type AddressReturnedData,
  type DeliveryAreaValues,
} from "@/modules/user/user.schema";

const CheckoutFormSchema = DeliveryAreaSchema.extend({
  customerNotes: z
    .string()
    .max(500, "Notes must be 500 characters or less")
    .optional(),
});

type CheckoutFormValues = z.infer<typeof CheckoutFormSchema>;
import { CustomDialog } from "@/my-components/dialog/CustomDialog";
import { zodResolver } from "@hookform/resolvers/zod";
import { MapPin, PlusIcon } from "lucide-react";
import { useState } from "react";
import {
  Controller,
  useForm,
  type ControllerRenderProps,
} from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import AddressCard from "../../user/components/cards/AddressCard";
import { useCreateCheckoutSession } from "../hooks/payment.hooks";
import { useAuthUserStore } from "@/modules/user/stores/user.stores";
import { formatDeliveryType } from "@/utils/utils";
import { TextAreaField } from "@/my-components/form/TextAreaField";
import { Spinner } from "@/components/ui/spinner";
import { ErrorAlert } from "@/my-components/error/ErrorAlert";
import { EmptyStateSmallPage } from "@/my-components/empty/EmptyStateSmallPage";
import { useGetAppSettings } from "@/modules/user/queries/app-settings.queries";

export default function CheckoutPage() {
  const [open, setOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  const currentMealPlanSelection = useCheckoutSelectionStore(
    (s) => s.currentMealPlanSelection,
  );
  const {
    data: getAllAddress,
    isLoading: isAllAddressLoading,
    isError: isAllAddressError,
  } = useGetAllAddress();
  const { data: getAllDeliveryArea } = useGetAllDeliveryArea();
  const { data: getDefaultAddress } = useGetDefaultAddress();
  const {
    mutate: createCheckoutSession,
    isPending: isCheckoutSessionProcessing,
  } = useCreateCheckoutSession();
  const { user } = useAuthUserStore();
  const { data: appSettings } = useGetAppSettings();

  const isMealPlanEmpty = !currentMealPlanSelection?.length;
  const isDefaultAddressMissing = !getDefaultAddress;
  const allowNewSubscriptions =
    appSettings?.subscriptionSettings?.allowNewSubscriptions ?? true;

  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(CheckoutFormSchema),
    defaultValues: {
      deliveryFee: getAllDeliveryArea?.[0]?.deliveryFee ?? 0,
      areaName: getAllDeliveryArea?.[0]?.areaName ?? "",
      _id: getAllDeliveryArea?.[0]?._id ?? "",
      customerNotes: "",
    },
  });

  const {
    control,
    watch,
    register,
    formState: { errors },
  } = form;

  const selectedDeliveryFee = watch("deliveryFee") ?? 0;
  const selectedAreaName = watch("areaName") ?? "";
  const customerNotes = watch("customerNotes") ?? "";
  const subtotal =
    currentMealPlanSelection?.reduce(
      (acc, meal) => acc + (meal.unitPrice ?? 0) * (meal.quantity ?? 0),
      0,
    ) ?? 0;
  const totalDeliveryFee = currentMealPlanSelection?.every(
    (meal) => meal.deliveryType === "store_pickup",
  )
    ? 0
    : selectedDeliveryFee *
      (currentMealPlanSelection?.reduce(
        (acc, meal) => acc + (meal.days ?? 0),
        0,
      ) ?? 0);
  const totalPayment = subtotal + totalDeliveryFee;

  const isAddressMatchingDeliveryArea = (
    addressCity: string,
    areaName: string,
  ): boolean => {
    const normalizedCity = addressCity
      .toLowerCase()
      .replace(/\s*city\s*/i, "")
      .trim();
    const normalizedArea = areaName.toLowerCase().trim();
    return (
      normalizedCity.includes(normalizedArea) ||
      normalizedArea.includes(normalizedCity)
    );
  };

  const handleContinuePayment = () => {
    if (isDefaultAddressMissing) {
      toast.error("Address cannot be empty");
      return;
    }

    if (!selectedDeliveryFee) {
      toast.error("Please select delivery area");
      return;
    }

    if (
      getDefaultAddress &&
      !isAddressMatchingDeliveryArea(getDefaultAddress.city, selectedAreaName)
    ) {
      toast.error(
        `Your default address (${getDefaultAddress.city}) does not match the selected delivery area (${selectedAreaName}).`,
      );
      return;
    }

    setDialogOpen(true);
  };

  const handleConfirmPayment = () => {
    if (isMealPlanEmpty) return;
    if (!getDefaultAddress) return;

    const selectedDeliveryAreaDetails = {
      deliveryFee: selectedDeliveryFee,
      areaName: selectedAreaName,
    };

    createCheckoutSession({
      mealPlanValue: currentMealPlanSelection,
      defaultAddressValue: getDefaultAddress,
      totalDeliveryFee,
      userId: user?._id,
      selectedDeliveryAreaInfo: selectedDeliveryAreaDetails,
      customerNotes,
    });
  };

  const handleDeliveryChange = (
    field: ControllerRenderProps<DeliveryAreaValues, "deliveryFee">,
    value: string,
    areas: DeliveryAreaValues[],
    setValue: (name: keyof DeliveryAreaValues, value: string | number) => void,
  ) => {
    const selectedArea = areas.find(
      (area) => area.deliveryFee === Number(value),
    );
    if (!selectedArea) return;

    field.onChange(Number(value));

    setValue("areaName", selectedArea.areaName);
  };

  const renderAddressContent = () => {
    // Loading state
    if (isAllAddressLoading) {
      return (
        <div className="flex items-center justify-center py-8">
          <Spinner />
          <span className="ml-2 text-sm text-muted-foreground">
            Loading addresses...
          </span>
        </div>
      );
    }

    // Error state
    if (isAllAddressError) {
      return (
        <ErrorAlert message="Failed to load addresses. Please check your network connection and try again." />
      );
    }

    // Empty state
    if (!getAllAddress || getAllAddress.length === 0) {
      return (
        <EmptyStateSmallPage
          icon={MapPin}
          title="No addresses yet"
          description="Add your first address to get started"
        />
      );
    }

    // Success state with data
    return getAllAddress.map((item: AddressReturnedData, index: number) => (
      <AddressCard key={item._id || index} address={item} />
    ));
  };

  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-24 py-16">
      <CustomDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        title="Proceed to Payment?"
        description="After confirming you will be redirected to the payment process"
        confirmText="Proceed"
        cancelText="Cancel"
        variant="default"
        onConfirm={handleConfirmPayment}
      />
      {/* Order Summary */}
      <div className="order-1 md:order-2 md:col-span-1">
        <Card className="border-none shadow-md rounded-2xl">
          <CardHeader className="border-none">
            <CardTitle className="text-lg font-display">Your Order</CardTitle>
          </CardHeader>

          <CardContent className="space-y-6 pt-0">
            {currentMealPlanSelection?.map((meal) => (
              <div
                key={meal.mealPlanName}
                className="flex items-start justify-between gap-4 md:flex-col lg:flex-row"
              >
                <div className="flex items-start gap-3">
                  <div className="relative h-88 w-88 overflow-hidden rounded-md bg-muted shrink-0">
                    <img
                      src={meal.imageUrl}
                      alt={meal.mealPlanName}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="space-y-0.5 text-sm">
                    <p className="font-medium leading-snug">
                      {meal.mealPlanName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {meal.calories} / {meal.days} days / {meal.deliveryWindow}
                    </p>
                    <p className="text-xs text-black-secondary">
                      Delivery:{" "}
                      <span className="font-medium text-foreground">
                        {formatDeliveryType(meal.deliveryType)}
                      </span>
                    </p>
                    <p className="text-xs text-black-secondary">
                      Start date:{" "}
                      <span className="text-foreground">{meal.startDate}</span>
                    </p>
                  </div>
                </div>

                <p className="text-sm font-semibold">₱{meal.unitPrice}</p>
              </div>
            ))}

            <Separator />

            {/* Price Summary */}
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">{subtotal}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-medium">
                  {totalDeliveryFee === 0 ? "Free" : totalDeliveryFee}
                </span>
              </div>

              <Separator className="my-2" />

              <div className="flex justify-between text-base font-semibold">
                <span>Total</span>
                <span>{totalPayment}</span>
              </div>
            </div>
          </CardContent>

          <CardFooter className="flex py-32 pt-0 border-none flex-col">
            <Button
              key="cotinue-payment-btn"
              data-testid="checkout-continue-payment-btn"
              className="w-full text-sm md:text-base"
              size="lg"
              onClick={handleContinuePayment}
              disabled={isCheckoutSessionProcessing || !allowNewSubscriptions}
            >
              {isCheckoutSessionProcessing
                ? "Redirecting to Payment...."
                : "Continue to Payment"}
            </Button>
            {!allowNewSubscriptions && (
              <p className="text-sm text-destructive font-medium">
                New subscriptions are currently not available. Please check back
                later.
              </p>
            )}
          </CardFooter>
        </Card>
      </div>

      {/* Billing Address */}
      <div className="order-2 md:order-1 md:col-span-2 space-y-5">
        <Card className="shadow-md border-none">
          <CardHeader className="border-none">
            <CardTitle className="text-lg font-display">
              Billing Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 pt-0">
            {renderAddressContent()}

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button
                  key="add-new-address-btn"
                  size="sm"
                  className="w-full text-primary border-none shadow-none focus-visible:ring-0 hover:bg-transparent active:bg-transparent hover:text-black cursor-pointer"
                  variant="ghost"
                >
                  <PlusIcon />
                  Add new address
                </Button>
              </SheetTrigger>
              <AddressDetailsForm
                onClose={() => setOpen(false)}
                mode="create"
              />
            </Sheet>
          </CardContent>
        </Card>

        {/* Delivery Area */}
        <Card className="shadow-md border-none">
          <CardHeader className="border-none">
            <CardTitle className="text-lg font-display">
              Delivery Area
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <Controller
              name="deliveryFee"
              control={control}
              render={({ field }) => (
                <RadioGroup
                  value={String(field.value)}
                  onValueChange={(val) =>
                    handleDeliveryChange(
                      field,
                      val,
                      getAllDeliveryArea ?? [],
                      form.setValue,
                    )
                  }
                  className="space-y-2"
                >
                  {getAllDeliveryArea?.map((area: DeliveryAreaValues) => (
                    <Label
                      key={area._id}
                      htmlFor={area._id}
                      className="flex items-center justify-between w-full cursor-pointer rounded-md px-4 py-1 transition"
                    >
                      <div className="flex items-center gap-3">
                        <RadioGroupItem
                          value={String(area.deliveryFee)}
                          id={area._id}
                          className="border border-gray-400 data-[state=checked]:border-primary data-[state=checked]:bg-primary w-12 h-12"
                        />
                        <span>{area.areaName}</span>
                      </div>

                      <span className="font-medium">₱{area.deliveryFee}</span>
                    </Label>
                  ))}
                </RadioGroup>
              )}
            />
          </CardContent>
        </Card>

        {/* Customer Notes */}
        <Card className="shadow-md border-none">
          <CardHeader className="border-none">
            <CardTitle className="text-lg font-display">
              Special Instructions
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <TextAreaField
              name="customerNotes"
              label="Notes (Optional)"
              placeholder="E.g., Allergic to shrimp, no spicy food, extra sauce on the side..."
              description="Let us know about any allergies, dietary restrictions, or special requests."
              rows={3}
              register={register}
              error={errors.customerNotes?.message}
            />
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
