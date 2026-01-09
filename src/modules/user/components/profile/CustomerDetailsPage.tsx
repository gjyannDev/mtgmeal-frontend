import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import AddressCard from "@/modules/user/components/cards/AddressCard";
import { useGetDefaultAddress } from "@/modules/user/queries/address.queries";
import type { CustomerDetailsTypes } from "@/modules/user/types/user.types";
import { EmptyStateSmallPage } from "@/my-components/empty/EmptyStateSmallPage";
import { MapPin } from "lucide-react";

//TODO: add a button to set default address, it will open a sheet that contain address cards and in there you can set the default address
export default function CustomerDetailsPage({ data }: CustomerDetailsTypes) {
  const { data: defaultAddress } = useGetDefaultAddress();

  return (
    <Card className="border-sm">
      <CardHeader className="p-16">
        <CardTitle className="text-black">Account Details</CardTitle>
        <CardDescription className="text-black-secondary">
          Manage your personal information and contact details.
        </CardDescription>
      </CardHeader>
      <CardContent className="px-16 py-24">
        <div className="flex flex-col gap-12">
          <div>
            <Label htmlFor="email" className="text-md text-muted-foreground">
              Email
            </Label>
            <p className="text-black text-md">{data?.email}</p>
          </div>
          <div className="flex flex-col gap-8">
            <Label htmlFor="email" className="text-md text-muted-foreground">
              Address
            </Label>
            {defaultAddress ? (
              <AddressCard address={defaultAddress} />
            ) : (
              <EmptyStateSmallPage
                icon={<MapPin size={24} />}
                title="No Default Address"
                description="Please set a default adddress. This is needed to ensure that billing information is filled."
              />
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
