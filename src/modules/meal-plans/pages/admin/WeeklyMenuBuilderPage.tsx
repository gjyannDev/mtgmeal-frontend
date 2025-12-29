import { Button } from "@/components/ui/button";
import { navigate } from "@/lib/navigation";
import { PlusIcon } from "lucide-react";

export default function WeeklyMenuBuilderPage() {
  return (
    <section className="flex flex-col gap-24">
      <div className="flex justify-between items-center">
        <div></div>
        <Button
          variant="default"
          size="sm"
          onClick={() => navigate("/admin/weekly-menu-builder/create-menu")}
        >
          <PlusIcon className="mr-2 h-4 w-4" />
          New Weekly Menu
        </Button>
      </div>

      {/* Rest of your page content/list goes here */}
    </section>
  );
}
