import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function PreferencesDetailsPage() {
  return (
    <Card className="border-sm">
      <CardHeader>
        <CardTitle className="text-black">Preferences</CardTitle>
        <CardDescription className="text-black-secondary">
          Manage your preferences and details
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div>
          {/* <Label htmlFor="email" className="text-md text-muted-foreground">
            Email
          </Label>
          <p className="text-black text-md">{data?.email}</p> */}
          <h2>Comming Soon</h2>
        </div>
      </CardContent>
    </Card>
  );
}
