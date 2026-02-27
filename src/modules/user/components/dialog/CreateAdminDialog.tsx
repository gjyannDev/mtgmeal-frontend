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
import { useForm } from "react-hook-form";
import { useState } from "react";
import {
  CreateAdminUserSchema,
  type CreateAdminUserFormValues,
} from "../../schemas/user-management.schema";
import { CustomDialog } from "@/my-components/dialog/CustomDialog";

interface CreateAdminDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: CreateAdminUserFormValues) => void;
  isLoading?: boolean;
  role: "admin" | "kitchen";
}

export function CreateAdminDialog({
  open,
  onClose,
  onSubmit,
  isLoading,
  role,
}: CreateAdminDialogProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<CreateAdminUserFormValues>({
    resolver: zodResolver(CreateAdminUserSchema),
    defaultValues: {
      email: "",
      password: "",
      role: role,
      profile: {
        fullName: "",
        phoneNumber: "",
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

  const handleFormSubmit = (data: CreateAdminUserFormValues) => {
    onSubmit({ ...data, role });
  };

  const handleSheetOpenChange = (isOpen: boolean) => {
    if (!isOpen) handleRequestClose();
  };

  const roleLabel = role === "admin" ? "Admin" : "Kitchen Staff";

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
                Create {roleLabel} User
              </SheetTitle>
              <SheetDescription className="text-sm text-black-secondary font-body">
                Create a new {roleLabel.toLowerCase()} account with profile
                information.
              </SheetDescription>
            </SheetHeader>
          </div>

          <div className="overflow-y-auto scroll-area flex-1 px-6 py-20">
            <form
              id="create-admin-form"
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
                />

                <TextField
                  name="password"
                  label="Password"
                  type="password"
                  placeholder="Enter password"
                  register={register}
                  error={errors.password?.message}
                />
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
                  form="create-admin-form"
                  size="sm"
                  disabled={isLoading}
                >
                  {isLoading ? "Creating..." : `Create ${roleLabel}`}
                </Button>
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
