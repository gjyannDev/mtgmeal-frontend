import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { TextField } from "@/my-components/form/TextField";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { useState } from "react";
import {
  CreateRiderUserSchema,
  type CreateRiderUserFormValues,
} from "../../schemas/user-management.schema";
import type { SelectOption } from "@/modules/inventory/types/inventory.types";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { CustomDialog } from "@/my-components/dialog/CustomDialog";

interface CreateRiderDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: CreateRiderUserFormValues) => void;
  isLoading?: boolean;
  deliveryAreaOptions: SelectOption[];
}

export function CreateRiderDialog({
  open,
  onClose,
  onSubmit,
  isLoading,
  deliveryAreaOptions,
}: CreateRiderDialogProps) {
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isDirty },
  } = useForm<CreateRiderUserFormValues>({
    resolver: zodResolver(CreateRiderUserSchema),
    defaultValues: {
      email: "",
      password: "",
      role: "rider",
      profile: {
        riderName: "",
        phoneNumber: "",
        deliveryAreas: [],
        availableWindows: [],
        vehicleType: "",
        vehiclePlateNumber: "",
      },
    },
  });

  const [showCloseConfirm, setShowCloseConfirm] = useState(false);

  const handleRequestClose = () => {
    if (isDirty) {
      setShowCloseConfirm(true);
    } else {
      reset();
      onClose();
    }
  };

  const handleConfirmClose = () => {
    setShowCloseConfirm(false);
    reset();
    onClose();
  };

  const handleFormSubmit = (data: CreateRiderUserFormValues) => {
    onSubmit(data);
  };

  const handleSheetOpenChange = (isOpen: boolean) => {
    if (!isOpen) handleRequestClose();
  };

  const deliveryWindowOptions = [
    { value: "AM", label: "AM (Morning)" },
    { value: "PM", label: "PM (Afternoon)" },
  ];

  return (
    <>
      <CustomDialog
        open={showCloseConfirm}
        onOpenChange={setShowCloseConfirm}
        title="Discard changes?"
        description="You have unsaved changes. Closing now will discard all progress. Are you sure?"
        confirmText="Discard"
        cancelText="Keep Editing"
        variant="error"
        onConfirm={handleConfirmClose}
      />
      <Sheet open={open} onOpenChange={handleSheetOpenChange}>
        <SheetContent className="flex flex-col p-0 sm:max-w-sm">
          <div className="p-4.5 border-b sticky top-0 bg-background z-10">
            <SheetHeader className="flex flex-col gap-0">
              <SheetTitle className="text-lg font-display">
                Create Rider User
              </SheetTitle>
              <SheetDescription className="text-sm text-black-secondary font-body">
                Create a new rider account with delivery profile information.
              </SheetDescription>
            </SheetHeader>
          </div>

          <div className="overflow-y-auto scroll-area flex-1 px-6 py-20">
            <form
              id="create-rider-form"
              onSubmit={handleSubmit(handleFormSubmit)}
              className="space-y-6"
            >
              {/* Account Information */}
              <div className="space-y-4">
                <h4 className="font-medium text-sm text-muted-foreground">
                  Account Information
                </h4>

                {/* Email - Full Width */}
                <TextField
                  name="email"
                  label="Email"
                  type="email"
                  placeholder="Enter email"
                  register={register}
                  error={errors.email?.message}
                />

                {/* Password - Full Width */}
                <TextField
                  name="password"
                  label="Password"
                  type="password"
                  placeholder="Enter password"
                  register={register}
                  error={errors.password?.message}
                />
              </div>

              {/* Rider Profile */}
              <div className="space-y-4">
                <h4 className="font-medium text-sm text-muted-foreground">
                  Rider Profile
                </h4>
                <div className="flex flex-col gap-12">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Rider Name - Full Width */}
                    <TextField
                      name="profile.riderName"
                      label="Rider Name"
                      placeholder="Enter rider name"
                      register={register}
                      error={errors.profile?.riderName?.message}
                    />
                    {/* Phone Number - Full Width */}
                    <TextField
                      name="profile.phoneNumber"
                      label="Phone Number"
                      placeholder="Enter phone number"
                      register={register}
                      error={errors.profile?.phoneNumber?.message}
                    />
                  </div>
                  {/* Delivery Areas - Full Width */}
                  <div className="flex flex-col gap-2">
                    <Label className="text-sm font-medium">
                      Delivery Areas
                    </Label>
                    <Controller
                      name="profile.deliveryAreas"
                      control={control}
                      render={({ field }) => (
                        <div className="max-h-88 overflow-y-auto border rounded-md p-3 scroll-area grid grid-cols-2 gap-3">
                          {deliveryAreaOptions.map((option) => (
                            <div
                              key={option.value}
                              className="flex items-center space-x-2"
                            >
                              <Checkbox
                                id={`area-${option.value}`}
                                checked={field.value?.includes(option.value)}
                                onCheckedChange={(checked) => {
                                  const currentValue = field.value || [];
                                  if (checked) {
                                    field.onChange([
                                      ...currentValue,
                                      option.value,
                                    ]);
                                  } else {
                                    field.onChange(
                                      currentValue.filter(
                                        (value) => value !== option.value,
                                      ),
                                    );
                                  }
                                }}
                              />
                              <label
                                htmlFor={`area-${option.value}`}
                                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                              >
                                {option.label}
                              </label>
                            </div>
                          ))}
                        </div>
                      )}
                    />
                    {errors.profile?.deliveryAreas?.message && (
                      <p className="text-sm text-destructive">
                        {errors.profile.deliveryAreas.message}
                      </p>
                    )}
                  </div>

                  {/* Delivery Windows - Checkbox Group */}
                  <div className="flex flex-col gap-2">
                    <Label className="text-sm font-medium">
                      Delivery Windows
                    </Label>
                    <Controller
                      name="profile.availableWindows"
                      control={control}
                      render={({ field }) => (
                        <div className="space-y-2">
                          {deliveryWindowOptions.map((option) => (
                            <div
                              key={option.value}
                              className="flex items-center space-x-2"
                            >
                              <Checkbox
                                id={`window-${option.value}`}
                                checked={field.value?.includes(option.value)}
                                onCheckedChange={(checked) => {
                                  const currentValue = field.value || [];
                                  if (checked) {
                                    field.onChange([
                                      ...currentValue,
                                      option.value,
                                    ]);
                                  } else {
                                    field.onChange(
                                      currentValue.filter(
                                        (value) => value !== option.value,
                                      ),
                                    );
                                  }
                                }}
                              />
                              <label
                                htmlFor={`window-${option.value}`}
                                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                              >
                                {option.label}
                              </label>
                            </div>
                          ))}
                        </div>
                      )}
                    />
                    {errors.profile?.availableWindows?.message && (
                      <p className="text-sm text-destructive">
                        {errors.profile.availableWindows.message}
                      </p>
                    )}
                  </div>

                  {/* Vehicle Type and Plate Number - Two Columns */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <TextField
                      name="profile.vehicleType"
                      label="Vehicle Type"
                      placeholder="e.g., Motorcycle, Car"
                      register={register}
                      error={errors.profile?.vehicleType?.message}
                    />
                    <TextField
                      name="profile.vehiclePlateNumber"
                      label="Vehicle Plate Number"
                      placeholder="Enter plate number"
                      register={register}
                      error={errors.profile?.vehiclePlateNumber?.message}
                    />
                  </div>
                </div>
              </div>
            </form>
            <div className="flex justify-end items-center gap-2 font-body mt-24">
              <div className="flex justify-end gap-3">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleRequestClose}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  form="create-rider-form"
                  size="sm"
                  disabled={isLoading}
                >
                  {isLoading ? "Creating..." : "Create Rider"}
                </Button>
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
