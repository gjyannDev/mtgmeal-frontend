import { Helmet } from "react-helmet-async";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { tabTriggerClass } from "@/constants/classNames";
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
    <section className="py-24">
      <Helmet>
        <title>Profile | MTG Meal</title>
      </Helmet>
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
