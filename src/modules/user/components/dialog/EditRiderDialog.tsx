import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TextField } from "@/my-components/form/TextField";
import { Eye, EyeOff } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import {
  UpdateRiderUserSchema,
  type UpdateRiderUserFormValues,
} from "../../schemas/user-management.schema";
import type { StaffUser, RiderProfile } from "../../types/user.types";
import type { SelectOption } from "@/modules/inventory/types/inventory.types";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { CustomDialog } from "@/my-components/dialog/CustomDialog";
import { useEffect, useState } from "react";

interface EditRiderDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: UpdateRiderUserFormValues) => void;
  isLoading?: boolean;
  user: StaffUser | null;
  deliveryAreaOptions: SelectOption[];
}

export function EditRiderDialog({
  open,
  onClose,
  onSubmit,
  isLoading,
  user,
  deliveryAreaOptions,
}: EditRiderDialogProps) {
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isDirty },
  } = useForm<UpdateRiderUserFormValues>({
    resolver: zodResolver(UpdateRiderUserSchema),
  });

  useEffect(() => {
    if (user && open) {
      const profile = user.profile as RiderProfile;
      reset({
        email: user.email,
        password: "",
        profile: {
          riderName: profile?.riderName || "",
          phoneNumber: profile?.phoneNumber || "",
          deliveryAreas: profile?.deliveryAreas || [],
          availableWindows: profile?.availableWindows || [],
          vehicleType: profile?.vehicleType || "",
          vehiclePlateNumber: profile?.vehiclePlateNumber || "",
        },
      });
    }
  }, [user, open, reset]);

  const [showCloseConfirm, setShowCloseConfirm] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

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

  const handleFormSubmit = (data: UpdateRiderUserFormValues) => {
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
                Edit Rider User
              </SheetTitle>
              <SheetDescription className="text-sm text-black-secondary font-body">
                Update rider account and delivery profile information.
              </SheetDescription>
            </SheetHeader>
          </div>

          <div className="overflow-y-auto scroll-area flex-1 px-6 py-20">
            <form
              id="edit-rider-form"
              onSubmit={handleSubmit(handleFormSubmit)}
              className="space-y-6"
            >
              {/* Account Information */}
              <div className="space-y-4">
                <h4 className="font-medium text-sm text-muted-foreground">
                  Account Information
                </h4>

                <TextField
                  name="email"
                  label="Email"
                  type="email"
                  placeholder="Enter email"
                  register={register}
                  error={errors.email?.message}
                  disabled
                />

                <div className="space-y-1">
                  <label className="text-sm font-display font-bold text-black-secondary">
                    New Password
                  </label>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="Leave blank to keep current password"
                      autoComplete="new-password"
                      className="placeholder:text-sm placeholder:text-placeholder pr-10"
                      {...register("password")}
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      onClick={() => setShowPassword((prev) => !prev)}
                      tabIndex={-1}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="text-sm text-destructive">
                      {errors.password.message as string}
                    </p>
                  )}
                </div>
              </div>

              {/* Rider Profile */}
              <div className="space-y-4">
                <h4 className="font-medium text-sm text-muted-foreground">
                  Rider Profile
                </h4>
                <div className="flex flex-col gap-12">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <TextField
                      name="profile.riderName"
                      label="Rider Name"
                      placeholder="Enter rider name"
                      register={register}
                      error={errors.profile?.riderName?.message}
                    />
                    <TextField
                      name="profile.phoneNumber"
                      label="Phone Number"
                      placeholder="Enter phone number"
                      register={register}
                      error={errors.profile?.phoneNumber?.message}
                    />
                  </div>

                  {/* Delivery Areas */}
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

                  {/* Delivery Windows */}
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

                  {/* Vehicle Type and Plate Number */}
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
                  form="edit-rider-form"
                  size="sm"
                  disabled={isLoading}
                >
                  {isLoading ? "Updating..." : "Update Rider"}
                </Button>
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
