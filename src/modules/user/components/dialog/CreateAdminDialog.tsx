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
import {
  CreateAdminUserSchema,
  type CreateAdminUserFormValues,
} from "../../schemas/user-management.schema";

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
    formState: { errors },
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

  const handleFormSubmit = (data: CreateAdminUserFormValues) => {
    onSubmit({ ...data, role });
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const roleLabel = role === "admin" ? "Admin" : "Kitchen Staff";

  return (
    <Sheet open={open} onOpenChange={handleClose}>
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
                onClick={handleClose}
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
  );
}
