import { Helmet } from "react-helmet-async";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import MealCategoriesTab from "@/modules/inventory/components/tab/MealCategoriesTab";
import MealItemsTab from "@/modules/inventory/components/tab/MealItemsTab";
import { Clipboard, Folders } from "lucide-react";

export default function MealLibraryPage() {
  return (
    <>
      <Helmet>
        <title>Meal Library | MTG Meal</title>
      </Helmet>
      <Tabs defaultValue="meals">
        <TabsList className="flex gap-24 bg-transparent justify-between border-none shadow-none p-0 ">
          <TabsTrigger
            key="meals"
            value="meals"
            className="p-0 border-b-2 border-transparent data-[state=active]:border-b-primary data-[state=active]:text-primary transition-colors rounded-none"
          >
            <Clipboard />
            Meal Items
          </TabsTrigger>
          <TabsTrigger
            key="mealCategories"
            value="mealCategories"
            className="p-0 border-b-2 border-transparent data-[state=active]:border-b-primary data-[state=active]:text-primary transition-colors rounded-none"
          >
            <Folders />
            Meal Categories
          </TabsTrigger>
        </TabsList>
        <TabsContent value="meals">
          <MealItemsTab />
        </TabsContent>
        <TabsContent value="mealCategories">
          <MealCategoriesTab />
        </TabsContent>
      </Tabs>
    </>
  );
}
