import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Item } from "@/components/ui/item";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { tabTriggerClass } from "@/constants/classNames";
import PlaceHolderImage from "@/modules/auth/assets/images/user-placeholder.png";
import CustomerDetailsPage from "@/modules/user/components/profile/CustomerDetailsPage";
import PreferencesDetailsPage from "@/modules/user/components/profile/PreferencesDetailsPage";
import SecurityDetailsPage from "@/modules/user/components/profile/SecurityDetailsPage";
import { useAuthUserStore } from "@/modules/user/stores/user.stores";
import { useSearchParams } from "react-router-dom";

export default function UserProfilePage() {
  const { user } = useAuthUserStore();
  const [searchParams, setSearchParams] = useSearchParams();

  const activeTab = searchParams.get("tab") ?? "profile";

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
      <Tabs
        className="my-12"
        value={activeTab}
        onValueChange={(value) => {
          const next = new URLSearchParams(searchParams);
          next.set("tab", value);
          setSearchParams(next);
        }}
      >
        <TabsList className="bg-transparent flex flex-row gap-24">
          {tab_props.map((tab) => (
            <TabsTrigger
              key={tab.key}
              value={tab.value}
              className={tabTriggerClass}
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="profile">
          {user && <CustomerDetailsPage data={user} />}
        </TabsContent>
        <TabsContent value="preferences">
          <PreferencesDetailsPage />
        </TabsContent>
        <TabsContent value="security">
          <SecurityDetailsPage />
        </TabsContent>
      </Tabs>
    </section>
  );
}
