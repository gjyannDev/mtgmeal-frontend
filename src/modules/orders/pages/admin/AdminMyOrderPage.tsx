import { Helmet } from "react-helmet-async";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { tabTriggerClass } from "@/constants/classNames";
import { Package, XCircle, PauseCircle } from "lucide-react";
import DeliveredOrdersTab from "@/modules/orders/components/tabs/DeliveredOrdersTab";
import CancellationRequestsTab from "@/modules/orders/components/tabs/CancellationRequestsTab";
import OnHoldOrdersTab from "@/modules/orders/components/tabs/OnHoldOrdersTab";

export default function AdminMyOrderPage() {
  return (
    <>
      <Helmet>
        <title>Orders | MTG Meal</title>
      </Helmet>
      <div className="flex flex-col gap-24">
        <Tabs defaultValue="delivered" className="w-full">
          <TabsList className="flex flex-wrap gap-3 sm:gap-6 bg-transparent justify-start border-none shadow-none p-0 h-auto">
            <TabsTrigger value="delivered" className={tabTriggerClass}>
              <Package className="h-4 w-4" />
              Delivered Orders
            </TabsTrigger>
            <TabsTrigger value="cancellations" className={tabTriggerClass}>
              <XCircle className="h-4 w-4" />
              Cancellation Requests
            </TabsTrigger>
            <TabsTrigger value="on-hold" className={tabTriggerClass}>
              <PauseCircle className="h-4 w-4" />
              On Hold Orders
            </TabsTrigger>
          </TabsList>

          <TabsContent value="delivered" className="mt-24">
            <DeliveredOrdersTab />
          </TabsContent>

          <TabsContent value="cancellations" className="mt-24">
            <CancellationRequestsTab />
          </TabsContent>

          <TabsContent value="on-hold" className="mt-24">
            <OnHoldOrdersTab />
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}
