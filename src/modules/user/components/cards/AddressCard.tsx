import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { EditIcon } from "lucide-react";
import type { DefaultAddressCardProps } from "../../types/user.types";

export default function AddressCard({
  address,
}: DefaultAddressCardProps) {
  return (
    <Card className="text-black shadow-none">
      <CardContent>
        <div className="flex gap-4 items-center justify-between">
          <p className="font-display">{address.fullName}</p>
          <p className="font-body text-muted-foreground text-xs">
            {address.phone}
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-black-secondary text-sm">
            {`${address.line1} ${address?.line2 ? address?.line2 : ""} ${address.city}, ${address.state} ${address.postalCode} ${address.country}`}
          </p>
          <div className="flex justify-between items-center">
            {address.isDefault ? (
              <Badge variant="outline" className="border-primary text-primary">
                Default
              </Badge>
            ) : (
              <div></div>
            )}
            <EditIcon className="w-16 text-accent" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
