import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { EditIcon, Trash2 } from "lucide-react";
import type { DefaultAddressCardProps } from "../../types/user.types";
import { useState } from "react";
import { Sheet, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import AddressDetailsForm from "@/modules/user/components/forms/AddressDetailsForm";
import { useDeleteAddress } from "@/modules/user/queries/address.queries";
import { CustomDialog } from "@/my-components/dialog/CustomDialog";
import { toast } from "sonner";

export default function AddressCard({ address }: DefaultAddressCardProps) {
  const [open, setOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const { mutate: deleteAddress, isPending: isDeleting } = useDeleteAddress();

  const handleDeleteAddress = () => {
    deleteAddress(address._id, {
      onSuccess: () => {
        toast.success("Address deleted successfully");
        setDeleteDialogOpen(false);
      },
      onError: () => {
        toast.error("Failed to delete address");
      },
    });
  };

  return (
    <>
      <CustomDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        title="Delete Address"
        description="Are you sure you want to delete this address? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={handleDeleteAddress}
        isLoading={isDeleting}
      />
      <Card className="text-black">
        <CardContent>
          <div className="flex gap-4 items-center justify-between">
            <p className="font-display">{address.fullName}</p>
            <p className="font-body text-muted-foreground text-xs">
              {address.phone}
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-black-secondary text-sm">
              {`${address.line1} ${address?.line2 ? address?.line2 : ""} ${
                address.city
              }, ${address.state} ${address.postalCode} ${address.country}`}
            </p>
            <div className="flex justify-between items-center">
              {address.isDefault ? (
                <Badge
                  variant="outline"
                  className="border-primary text-primary"
                >
                  Default
                </Badge>
              ) : (
                <div></div>
              )}
              <div className="flex items-center gap-2">
                <Sheet open={open} onOpenChange={setOpen}>
                  <SheetTrigger asChild>
                    <Button
                      key="edit-address-btn"
                      size="sm"
                      className="text-primary border-none shadow-none focus-visible:ring-0 hover:bg-transparent active:bg-transparent hover:text-black cursor-pointer justify-start p-0 w-auto h-auto"
                      variant="ghost"
                    >
                      <EditIcon className="h-4 w-4 text-accent cursor-pointer" />
                    </Button>
                  </SheetTrigger>
                  <AddressDetailsForm
                    key={address._id}
                    onClose={() => setOpen(false)}
                    mode="edit"
                    initialData={address}
                  />
                </Sheet>
                <Button
                  key="delete-address-btn"
                  size="sm"
                  className="text-destructive border-none shadow-none focus-visible:ring-0 hover:bg-transparent active:bg-transparent hover:text-red-600 cursor-pointer justify-start p-0 w-auto h-auto"
                  variant="ghost"
                  onClick={() => setDeleteDialogOpen(true)}
                  disabled={isDeleting}
                >
                  <Trash2 className="h-4 w-4 cursor-pointer" />
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
