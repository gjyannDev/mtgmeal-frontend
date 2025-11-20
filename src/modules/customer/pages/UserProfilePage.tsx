import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuthUser } from "@/modules/user/hooks/user.hooks";

export default function UserProfilePage() {
  const { data: user } = useAuthUser();

  return (
    <Tabs className="grid grid-cols-[180px_1fr] py-2">
      <aside className="">
        <p className="mb-4 text-sm font-semibold text-muted-foreground">
          General
        </p>
        <TabsList>
          <TabsTrigger value="profile">Account Details</TabsTrigger>
        </TabsList>
      </aside>

      <section>
        <TabsContent value="profile">
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Account Details</CardTitle>
              <CardDescription>
                Manage your personal information and contact details.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                TODO: Account details content.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </section>
    </Tabs>
  );
}
