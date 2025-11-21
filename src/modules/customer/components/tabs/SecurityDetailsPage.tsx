import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function SecurityDetailsPage() {
  return (
    <Card className="border-sm">
      <CardHeader>
        <CardTitle className="text-black">Security</CardTitle>
        <CardDescription className="text-black-secondary">
          Manage your password and change it.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div>
          <h2>Comming Soon</h2>
        </div>
      </CardContent>
    </Card>
  );
}
