import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { EditIcon } from "lucide-react";
import type { DefaultAddressCardProps } from "../../types/user.types";
import { useState } from "react";
import { Sheet, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import AddressDetailsForm from "@/modules/user/components/forms/AddressDetailsForm";

export default function AddressCard({ address }: DefaultAddressCardProps) {
  const [open, setOpen] = useState(false);

  return (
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
              <Badge variant="outline" className="border-primary text-primary">
                Default
              </Badge>
            ) : (
              <div></div>
            )}
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button
                  key="add-new-address-btn"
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
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
