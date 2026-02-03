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
import { useEffect, useCallback } from "react";
import {
  useCreateAddress,
  useUpdateAddress,
} from "../../queries/address.queries";
import {
  AddressSchema,
  UpdateAddressDtoSchema,
  type AddressReturnedData,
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

export type AddressDetailsParams = {
  onClose: () => void;
  mode: "create" | "edit";
  initialData?: AddressReturnedData;
};

export default function AddressDetailsForm({
  onClose,
  mode,
  initialData,
}: AddressDetailsParams) {
  const isEditMode = mode === "edit";
  const sheetTitle = isEditMode ? "Edit Address" : "Add New Address";
  const sheetDescription = isEditMode
    ? "Input new details for the address"
    : " Add a new address for the billing information";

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
      country: initialData?.country ?? "",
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
    formState: { errors },
  } = form;

  // Watch coordinates for MapPicker
  const watchedCoordinates = watch("coordinates");

  // Convert coordinates for MapPicker
  const mapPickerCoordinates: MapPickerCoordinates | null = watchedCoordinates
    ? {
        latitude: watchedCoordinates.latitude,
        longitude: watchedCoordinates.longitude,
      }
    : null;

  // Handle map picker coordinate changes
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

  // Handle reverse geocoded address from map picker (fills in address fields)
  const handleAddressResolved = useCallback(
    (address: ReverseGeocodedAddress) => {
      // Get current form values and merge with resolved address
      const currentValues = form.getValues();
      reset(
        {
          ...currentValues,
          line1: address.line1 || currentValues.line1,
          city: address.city || currentValues.city,
          state: address.state || currentValues.state,
          postalCode: address.postalCode || currentValues.postalCode,
          country: address.country || currentValues.country,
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
      country: initialData.country ?? "",
      isDefault: initialData.isDefault ?? false,
      coordinates: initialData.coordinates ?? null,
    });
  }, [isEditMode, initialData, reset]);

  return (
    <SheetContent className="p-16 flex flex-col">
      <SheetHeader className="flex flex-col gap-0">
        <SheetTitle className="text-lg font-display">{sheetTitle}</SheetTitle>
        <SheetDescription className="text-sm">
          {sheetDescription}
        </SheetDescription>
      </SheetHeader>

      <div className="mt-16 flex-1 overflow-y-auto p-2.5 scroll-area">
        <form onSubmit={handleSubmit(handleOnSubmit)}>
          <FieldSet>
            <FieldGroup className="flex gap-12">
              <h2 className="font-display text-base text-secondary-black">
                Contact Information
              </h2>
              {/* Full name */}
              <TextField
                name="fullName"
                label="Full Name"
                placeholder="Enter full name"
                register={register}
                error={errors.fullName?.message}
              />

              {/* Email */}
              <TextField
                name="email"
                label="Email"
                placeholder="Enter email address"
                register={register}
                error={errors.email?.message}
                autoComplete="email"
              />

              {/* Phone */}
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
              <h2 className="font-display text-base text-secondary-black">
                Shipping Address
              </h2>

              {/* Line 1 */}
              <TextField
                name="line1"
                label="Unit/House No., Street Name etc.."
                placeholder="Enter line1"
                register={register}
                error={errors.line1?.message}
              />

              {/* City */}
              <TextField
                name="city"
                label="City"
                placeholder="Enter city"
                register={register}
                error={errors.city?.message}
              />

              {/* State */}
              <TextField
                name="state"
                label="State"
                placeholder="Enter state"
                register={register}
                error={errors.state?.message}
              />

              {/* Postal Code */}
              <TextField
                name="postalCode"
                label="Postal Code"
                placeholder="Enter postal code"
                register={register}
                error={errors.postalCode?.message}
              />

              {/* Country */}
              <TextField
                name="country"
                label="Country"
                placeholder="Enter country"
                register={register}
                error={errors.country?.message}
                autoComplete="country"
              />
            </FieldGroup>

            {/* Map Picker for precise location */}
            <FieldGroup className="flex gap-12">
              <h2 className="font-display text-base text-secondary-black">
                Delivery Location
              </h2>
              <MapPicker
                initialCoordinates={mapPickerCoordinates}
                onChange={handleCoordinatesChange}
                onAddressResolved={handleAddressResolved}
                height="250px"
                accuracy={watchedCoordinates?.accuracy ?? null}
              />
            </FieldGroup>

            <FieldGroup className="flex gap-12">
              <CheckBoxFieldWithDescription
                name="isDefault"
                label="Set as Default Address"
                control={control}
                error={errors.isDefault?.message}
              />
              {errors.isDefault?.message}
            </FieldGroup>
          </FieldSet>
          <SheetFooter className="mt-6">
            <SheetClose asChild>
              <Button
                key="cancel-address-btn"
                variant="outline"
                size="sm2"
                onClick={() => reset()}
              >
                Cancel
              </Button>
            </SheetClose>
            <Button
              key="save-address-btn"
              type="submit"
              size="sm2"
              disabled={isAddressCreating}
            >
              {isAddressCreating ? "Saving Address..." : "Save Address"}
            </Button>
          </SheetFooter>
        </form>
      </div>
    </SheetContent>
  );
}
