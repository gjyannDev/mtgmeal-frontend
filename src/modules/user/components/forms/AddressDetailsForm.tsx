import { Button } from "@/components/ui/button";
import { FieldGroup, FieldSet } from "@/components/ui/field";
import {
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { CheckBoxFieldWithDescription } from "@/my-components/form/CheckBoxFieldWithDescription";
import { TextField } from "@/my-components/form/TextField";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useState, useEffect, useCallback } from "react";
import {
  useCreateAddress,
  useUpdateAddress,
} from "../../queries/address.queries";
import {
  AddressSchema,
  UpdateAddressDtoSchema,
  type CreateAddressDto,
  type UpdateAddressDto,
} from "../../user.schema";
import { useMutationCallbacks } from "@/hooks/use-mutation-callbacks";
import { formatAddress } from "@/utils/utils";
import {
  MapPicker,
  type MapPickerCoordinates,
  type ReverseGeocodedAddress,
} from "@/components/map-picker";
import { AddressSearchField } from "./AddressSearchField";
import type { AddressDetailsParams } from "@/modules/meal-plans/types/meal.plan.types";
import type { ResolvedAddress } from "@/modules/user/types/user.types";

export default function AddressDetailsForm({
  onClose,
  mode,
  initialData,
  open,
}: AddressDetailsParams) {
  const isEditMode = mode === "edit";
  const sheetTitle = isEditMode ? "Edit Address" : "Add New Address";
  const sheetDescription = isEditMode
    ? "Input new details for the address"
    : "Add a new address for the billing information";

  const [step, setStep] = useState<number>(0);
  const steps = ["Details", "Location", "Address"];

  const { buildCallbacks } = useMutationCallbacks({
    entityName: "Address",
    onClose,
  });

  const form = useForm<CreateAddressDto | UpdateAddressDto>({
    resolver: zodResolver(isEditMode ? UpdateAddressDtoSchema : AddressSchema),
    defaultValues: {
      fullName: initialData?.fullName ?? "",
      email: initialData?.email ?? "",
      phone: initialData?.phone ?? "",
      line1: initialData?.line1 ?? "",
      line2: initialData?.line2 ?? "",
      city: initialData?.city ?? "",
      state: initialData?.state ?? "",
      postalCode: initialData?.postalCode ?? "",
      country: "PH",
      isDefault: initialData?.isDefault ?? false,
      coordinates: initialData?.coordinates ?? null,
    },
  });

  const {
    register,
    handleSubmit,
    control,
    reset,
    watch,
    trigger,
    formState: { errors },
  } = form;

  const watchedCoordinates = watch("coordinates");

  const mapPickerCoordinates: MapPickerCoordinates | null = watchedCoordinates
    ? {
        latitude: watchedCoordinates.latitude,
        longitude: watchedCoordinates.longitude,
      }
    : null;

  const handleSearchAddressSelect = useCallback(
    (address: ResolvedAddress) => {
      const currentValues = form.getValues();
      reset(
        {
          ...currentValues,
          line1: address.line1 || currentValues.line1,
          city: address.city || currentValues.city,
          state: address.state || currentValues.state,
          postalCode: address.postalCode || currentValues.postalCode,
          country: "PH",
          coordinates: {
            latitude: address.coordinates.latitude,
            longitude: address.coordinates.longitude,
            accuracy: address.coordinates.accuracy,
          },
        },
        { keepDirty: true, keepTouched: true },
      );
    },
    [form, reset],
  );

  const handleCoordinatesChange = useCallback(
    (coords: MapPickerCoordinates) => {
      const currentValues = form.getValues();
      reset(
        {
          ...currentValues,
          coordinates: {
            latitude: coords.latitude,
            longitude: coords.longitude,
            accuracy: "manual" as const,
          },
        },
        { keepDirty: true, keepTouched: true },
      );
    },
    [form, reset],
  );

  const handleAddressResolved = useCallback(
    (address: ReverseGeocodedAddress) => {
      const currentValues = form.getValues();
      reset(
        {
          ...currentValues,
          line1: address.line1 || currentValues.line1,
          city: address.city || currentValues.city,
          state: address.state || currentValues.state,
          postalCode: address.postalCode || currentValues.postalCode,
          country: "PH",
        },
        { keepDirty: true, keepTouched: true },
      );
    },
    [form, reset],
  );

  const { mutate: createAddress, isPending: isAddressCreating } =
    useCreateAddress();
  const { mutate: updateAddress } = useUpdateAddress();

  const handleOnSubmit = (data: CreateAddressDto | UpdateAddressDto) => {
    if (isEditMode && initialData?._id) {
      updateAddress(
        { formValues: data as UpdateAddressDto, addressId: initialData._id },
        buildCallbacks("update", formatAddress({ ...initialData, ...data })),
      );
      return;
    }

    createAddress(
      data as CreateAddressDto,
      buildCallbacks("create", formatAddress(data as CreateAddressDto)),
    );
  };

  const handleNextStep = async () => {
    if (step === 0) {
      const valid = await trigger(["fullName", "email", "phone"]);
      if (valid) setStep(1);
    } else if (step === 1) {
      if (!watchedCoordinates) {
        form.setError("coordinates", {
          type: "manual",
          message: "Please set a map pin for your delivery location.",
        });
        return;
      }
      form.clearErrors("coordinates");
      const valid = await trigger(["coordinates"]);
      if (valid) setStep(2);
    }
  };

  useEffect(() => {
    if (!isEditMode || !initialData) return;
    reset({
      fullName: initialData.fullName ?? "",
      email: initialData.email ?? "",
      phone: initialData.phone ?? "",
      line1: initialData.line1 ?? "",
      line2: initialData.line2 ?? "",
      city: initialData.city ?? "",
      state: initialData.state ?? "",
      postalCode: initialData.postalCode ?? "",
      country: "PH",
      isDefault: initialData.isDefault ?? false,
      coordinates: initialData.coordinates ?? null,
    });
  }, [isEditMode, initialData, reset]);

  useEffect(() => {
    if (open === false) {
      reset({
        fullName: initialData?.fullName ?? "",
        email: initialData?.email ?? "",
        phone: initialData?.phone ?? "",
        line1: initialData?.line1 ?? "",
        line2: initialData?.line2 ?? "",
        city: initialData?.city ?? "",
        state: initialData?.state ?? "",
        postalCode: initialData?.postalCode ?? "",
        country: "PH",
        isDefault: initialData?.isDefault ?? false,
        coordinates: initialData?.coordinates ?? null,
      });
      setStep(0);
    }
  }, [open, initialData, reset]);

  return (
    <SheetContent className="p-16 flex flex-col">
      <SheetHeader className="flex flex-col gap-0">
        <SheetTitle className="text-lg font-display">{sheetTitle}</SheetTitle>
        <SheetDescription className="text-sm">
          {sheetDescription}
        </SheetDescription>

        <div className="flex items-center justify-between text-xs text-muted-foreground mt-12">
          <span>
            Step {step + 1} of {steps.length}
          </span>
          <span className="font-medium">{steps[step]}</span>
        </div>
      </SheetHeader>

      <div className="mt-16 flex-1 overflow-y-auto p-2.5 scroll-area">
        <form onSubmit={handleSubmit(handleOnSubmit)}>
          {/* ────────── Step 1: Personal Details ────────── */}
          {step === 0 && (
            <FieldSet>
              <FieldGroup className="flex gap-12">
                <h2 className="font-display text-base text-secondary-black">
                  Contact Information
                </h2>

                <TextField
                  name="fullName"
                  label="Full Name"
                  placeholder="Enter full name"
                  register={register}
                  error={errors.fullName?.message}
                />

                <TextField
                  name="email"
                  label="Email"
                  placeholder="Enter email address"
                  register={register}
                  error={errors.email?.message}
                  autoComplete="email"
                />

                <TextField
                  name="phone"
                  label="Phone"
                  placeholder="Enter phone number"
                  register={register}
                  error={errors.phone?.message}
                  autoComplete="phone"
                />
              </FieldGroup>

              <FieldGroup className="flex gap-12">
                <CheckBoxFieldWithDescription
                  name="isDefault"
                  control={control}
                  error={errors.isDefault?.message}
                />
              </FieldGroup>
            </FieldSet>
          )}

          {/* ────────── Step 2: Map Pin ────────── */}
          {step === 1 && (
            <FieldSet>
              <FieldGroup className="flex gap-12">
                <div className="flex flex-col">
                  <h2 className="font-display text-base text-secondary-black">
                    Confirm Delivery Location
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Search for your address or drop a pin on the map to set your
                    delivery location.
                  </p>
                </div>
                <FieldGroup className="flex gap-12">
                  <AddressSearchField
                    label="Search for your address"
                    placeholder="e.g. 123 Main St, Manila"
                    onAddressSelect={handleSearchAddressSelect}
                  />
                </FieldGroup>
                <MapPicker
                  initialCoordinates={mapPickerCoordinates}
                  onChange={handleCoordinatesChange}
                  onAddressResolved={handleAddressResolved}
                  height="280px"
                  accuracy={watchedCoordinates?.accuracy ?? null}
                />
                {errors.coordinates && (
                  <p className="text-xs text-destructive">
                    {errors.coordinates.message as string}
                  </p>
                )}
              </FieldGroup>
            </FieldSet>
          )}

          {/* ────────── Step 3: Address Details ────────── */}
          {step === 2 && (
            <FieldSet>
              <FieldGroup className="flex gap-12">
                <div className="flex flex-col">
                  <h2 className="font-display text-base text-secondary-black">
                    Address Details
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Review and edit the auto-filled address details below.
                  </p>
                </div>

                <TextField
                  name="line1"
                  label="Unit/House No., Street Name etc."
                  placeholder="Enter line1"
                  register={register}
                  error={errors.line1?.message}
                />

                <TextField
                  name="city"
                  label="City"
                  placeholder="Enter city"
                  register={register}
                  error={errors.city?.message}
                />

                <TextField
                  name="state"
                  label="Province"
                  placeholder="Enter province"
                  register={register}
                  error={errors.state?.message}
                />

                <TextField
                  name="postalCode"
                  label="Postal Code"
                  placeholder="Enter postal code"
                  register={register}
                  error={errors.postalCode?.message}
                />

                <TextField
                  name="country"
                  label="Country"
                  disabled={true}
                  placeholder="Enter country"
                  register={register}
                  error={errors.country?.message}
                  autoComplete="country"
                />
              </FieldGroup>
            </FieldSet>
          )}

          {/* ────────── Footer ────────── */}
          <SheetFooter className="mt-6">
            {step < steps.length - 1 ? (
              <div className="flex flex-row gap-12 self-end">
                {step === 0 ? (
                  <SheetClose asChild>
                    <Button
                      key="cancel-address-btn"
                      variant="outline"
                      size="sm"
                      onClick={() => reset()}
                    >
                      Cancel
                    </Button>
                  </SheetClose>
                ) : (
                  <Button
                    key="back-step-btn"
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setStep((s) => s - 1)}
                  >
                    Back
                  </Button>
                )}
                <Button
                  key="next-step-btn"
                  type="button"
                  size="sm"
                  onClick={handleNextStep}
                >
                  Next
                </Button>
              </div>
            ) : (
              <div className="flex flex-row gap-12 self-end">
                <Button
                  key="back-step-btn"
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setStep((s) => s - 1)}
                >
                  Back
                </Button>
                <Button
                  key="save-address-btn"
                  type="submit"
                  size="sm"
                  disabled={isAddressCreating}
                >
                  {isAddressCreating ? "Saving Address..." : "Save Address"}
                </Button>
              </div>
            )}
          </SheetFooter>
        </form>
      </div>
    </SheetContent>
  );
}
