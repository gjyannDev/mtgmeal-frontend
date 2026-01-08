import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import type { CustomerDetailsTypes } from "@/modules/user/types/user.types";

export default function CustomerDetailsPage({ data }: CustomerDetailsTypes) {
  return (
    <Card className="border-sm">
      <CardHeader className="p-16">
        <CardTitle className="text-black">Account Details</CardTitle>
        <CardDescription className="text-black-secondary">
          Manage your personal information and contact details.
        </CardDescription>
      </CardHeader>
      <CardContent className="p-16">
        <div>
          <Label htmlFor="email" className="text-md text-muted-foreground">
            Email
          </Label>
          <p className="text-black text-md">{data?.email}</p>
        </div>
        <div>
          <Label htmlFor="email" className="text-md text-muted-foreground">
            Address
          </Label>
          <p className="text-black text-md">{data?.email}</p>
        </div>
      </CardContent>
    </Card>
  );
}
