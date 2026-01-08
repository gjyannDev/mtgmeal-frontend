import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Item } from "@/components/ui/item";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PlaceHolderImage from "@/modules/auth/assets/images/user-placeholder.png";
import CustomerDetailsPage from "@/modules/user/components/profile/CustomerDetailsPage";
import PreferencesDetaisPage from "@/modules/user/components/profile/PreferencesDetaisPage";
import SecurityDetailsPage from "@/modules/user/components/profile/SecurityDetailsPage";
import { useAuthUserStore } from "@/modules/user/stores/user.stores";

export default function UserProfilePage() {
  const { user } = useAuthUserStore();

  const tab_props = [
    { key: "profile", value: "profile", label: "Account Details" },
    { key: "preferences", value: "preferences", label: "Preferences" },
    { key: "security", value: "security", label: "Security" },
  ];

  return (
    <section>
      <div>
        <Item className="flex items-center gap-3 py-12">
          <Avatar className="h-10 w-10">
            <AvatarImage src={PlaceHolderImage} alt="Daniela Samantha Cruz" />
            <AvatarFallback>DS</AvatarFallback>
          </Avatar>

          <div className="flex flex-col">
            <p className="text-sm font-semibold text-black">
              Daniela Samantha Cruz
            </p>
            <p className="text-xs text-black-secondary">{user?.email}</p>
          </div>
        </Item>
      </div>
      <Tabs className="my-24" defaultValue="profile">
        <TabsList className="bg-transparent flex justify-between">
          {tab_props.map((tab) => (
            <TabsTrigger key={tab.key} value={tab.value} className="text-black">
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="profile">
          {user && <CustomerDetailsPage data={user} />}
        </TabsContent>
        <TabsContent value="preferences">
          <PreferencesDetaisPage />
        </TabsContent>
        <TabsContent value="security">
          <SecurityDetailsPage />
        </TabsContent>
      </Tabs>
    </section>
  );
}
