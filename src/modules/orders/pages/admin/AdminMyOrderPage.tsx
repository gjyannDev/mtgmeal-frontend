import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { tabTriggerClass } from "@/constants/classNames";
import { Package, XCircle } from "lucide-react";
import DeliveredOrdersTab from "@/modules/orders/components/tabs/DeliveredOrdersTab";
import CancellationRequestsTab from "@/modules/orders/components/tabs/CancellationRequestsTab";

export default function AdminMyOrderPage() {
  return (
    <div className="flex flex-col gap-24">
      <Tabs defaultValue="delivered" className="w-full">
        <TabsList className="flex gap-24 bg-transparent justify-start border-none shadow-none p-0">
          <TabsTrigger value="delivered" className={tabTriggerClass}>
            <Package className="h-4 w-4" />
            Delivered Orders
          </TabsTrigger>
          <TabsTrigger value="cancellations" className={tabTriggerClass}>
            <XCircle className="h-4 w-4" />
            Cancellation Requests
          </TabsTrigger>
        </TabsList>

        <TabsContent value="delivered" className="mt-24">
          <DeliveredOrdersTab />
        </TabsContent>

        <TabsContent value="cancellations" className="mt-24">
          <CancellationRequestsTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
