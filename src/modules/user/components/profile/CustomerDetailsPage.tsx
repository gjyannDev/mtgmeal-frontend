import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Sheet, SheetTrigger } from "@/components/ui/sheet";
import AddressCard from "@/modules/user/components/cards/AddressCard";
import AddressDetailsForm from "@/modules/user/components/forms/AddressDetailsForm";
import { useGetAllAddress } from "@/modules/user/queries/address.queries";
import type { CustomerDetailsTypes } from "@/modules/user/types/user.types";
import type { AddressReturnedData } from "@/modules/user/user.schema";
import { EmptyStateSmallPage } from "@/my-components/empty/EmptyStateSmallPage";
import { MapPin, PlusIcon, AlertCircle, Loader2 } from "lucide-react";
import { useState } from "react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function CustomerDetailsPage({ data }: CustomerDetailsTypes) {
  const [open, setOpen] = useState(false);

  const { data: getAllAddress, isLoading, isError } = useGetAllAddress();

  const renderAddressContent = () => {
    // Loading state
    if (isLoading) {
      return (
        <div className="flex items-center justify-center py-8">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          <span className="ml-2 text-sm text-muted-foreground">
            Loading addresses...
          </span>
        </div>
      );
    }

    // Error state
    if (isError) {
      return (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Failed to load addresses. Please check your network connection and
            try again.
          </AlertDescription>
        </Alert>
      );
    }

    // Empty state
    if (!getAllAddress || getAllAddress.length === 0) {
      return (
        <EmptyStateSmallPage
          icon={MapPin}
          title="No addresses yet"
          description="Add your first address to get started"
        />
      );
    }

    // Success state with data
    return getAllAddress.map((item: AddressReturnedData, index: number) => (
      <AddressCard key={item._id || index} address={item} />
    ));
  };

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
            <Label
              htmlFor="addresses"
              className="text-md text-muted-foreground"
            >
              Addresses
            </Label>

            {renderAddressContent()}

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button
                  key="add-new-address-btn"
                  size="sm"
                  className="w-full text-primary border-none shadow-none focus-visible:ring-0 hover:bg-transparent active:bg-transparent hover:text-black cursor-pointer"
                  variant="ghost"
                >
                  <PlusIcon />
                  Add new address
                </Button>
              </SheetTrigger>
              <AddressDetailsForm
                open={open}
                onClose={() => setOpen(false)}
                mode="create"
              />
            </Sheet>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
