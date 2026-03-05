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
import { useForm } from "react-hook-form";
import {
  UpdateAdminUserSchema,
  type UpdateAdminUserFormValues,
} from "../../schemas/user-management.schema";
import type { StaffUser, AdminProfile } from "../../types/user.types";
import { useEffect, useState } from "react";
import { CustomDialog } from "@/my-components/dialog/CustomDialog";

interface EditAdminDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: UpdateAdminUserFormValues) => void;
  isLoading?: boolean;
  user: StaffUser | null;
}

export function EditAdminDialog({
  open,
  onClose,
  onSubmit,
  isLoading,
  user,
}: EditAdminDialogProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<UpdateAdminUserFormValues>({
    resolver: zodResolver(UpdateAdminUserSchema),
  });

  useEffect(() => {
    if (user && open) {
      const profile = user.profile as AdminProfile;
      reset({
        email: user.email,
        password: "",
        profile: {
          fullName: profile?.fullName || "",
          phoneNumber: profile?.phoneNumber || "",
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

  const handleFormSubmit = (data: UpdateAdminUserFormValues) => {
    onSubmit(data);
  };

  const handleSheetOpenChange = (isOpen: boolean) => {
    if (!isOpen) handleRequestClose();
  };

  const roleLabel = user?.role === "admin" ? "Admin" : "Kitchen Staff";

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
                Edit {roleLabel} User
              </SheetTitle>
              <SheetDescription className="text-sm text-black-secondary font-body">
                Update {roleLabel.toLowerCase()} account information.
              </SheetDescription>
            </SheetHeader>
          </div>

          <div className="overflow-y-auto scroll-area flex-1 px-6 py-20">
            <form
              id="edit-admin-form"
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

              {/* Profile Information */}
              <div className="space-y-4">
                <h4 className="font-medium text-sm text-muted-foreground">
                  Profile Information
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <TextField
                    name="profile.fullName"
                    label="Full Name"
                    placeholder="Enter full name"
                    register={register}
                    error={errors.profile?.fullName?.message}
                  />
                  <TextField
                    name="profile.phoneNumber"
                    label="Phone Number"
                    placeholder="Enter phone number"
                    register={register}
                    error={errors.profile?.phoneNumber?.message}
                  />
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
                  form="edit-admin-form"
                  size="sm"
                  disabled={isLoading}
                >
                  {isLoading ? "Updating..." : `Update ${roleLabel}`}
                </Button>
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
