import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DateSelectField } from "@/my-components/date/DateSelectField";
import {
  formatToShortDateLuxon,
  getCurrentFormattedDate,
} from "@/utils/date.utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { BikeIcon, CalendarIcon, StoreIcon } from "lucide-react";
import { FormProvider, useForm } from "react-hook-form";
import TodayViewTab from "../../components/tabs/TodayViewTab";
import { DKVTableFilterSchema } from "../../orders.schema";
import { tabTriggerClass } from "@/constants/classNames";
import DeliveryBoardTab2 from "@/modules/delivery/components/tabs/DeliveryBoardTab2";
import StorePickUpTab from "@/modules/delivery/components/tabs/StorePickUpTab";

export default function DailyKitchenViewPage() {
  const form = useForm({
    resolver: zodResolver(DKVTableFilterSchema),
    defaultValues: {
      kitchenDate: getCurrentFormattedDate(),
      deliveryArea: "",
      deliveryWindow: "",
    },
  });

  const {
    control,
    watch,
    formState: { errors },
  } = form;

  const kitchenDate = watch("kitchenDate");

  const formatedKitchenDay = formatToShortDateLuxon(kitchenDate, 1);

  return (
    <FormProvider {...form}>
      <div className="flex flex-col gap-32 mt-16">
        {/* Date filter */}
        <div className="flex gap-32 items-center text-sm">
          <div className="flex gap-16 items-center">
            <p className="font-body font-bold text-sm">Kitchen Day:</p>
            <DateSelectField
              control={control}
              name="kitchenDate"
              error={errors.kitchenDate?.message}
            />
          </div>
          <div>
            <p className="font-body">
              {`Cooking for ${
                formatedKitchenDay ? formatedKitchenDay : "please select a date"
              } (serve date).`}
            </p>
          </div>
        </div>

        <Tabs defaultValue="todayView">
          <TabsList className="flex gap-24 bg-transparent justify-between border-none shadow-none p-0 ">
            <TabsTrigger
              key="todayView"
              value="todayView"
              className={tabTriggerClass}
            >
              <CalendarIcon />
              Today View
            </TabsTrigger>
            <TabsTrigger
              key="deliveryBoard"
              value="deliveryBoard"
              className={tabTriggerClass}
            >
              <BikeIcon />
              Delivery Board
            </TabsTrigger>
            <TabsTrigger
              key="storePickupBoard"
              value="storePickupBoard"
              className={tabTriggerClass}
            >
              <StoreIcon />
              Store Pickup Board
            </TabsTrigger>
          </TabsList>
          <TabsContent value="todayView">
            <TodayViewTab />
          </TabsContent>
          <TabsContent value="deliveryBoard">
            <DeliveryBoardTab2 />
          </TabsContent>
          <TabsContent value="storePickupBoard">
            <StorePickUpTab />
          </TabsContent>
        </Tabs>
      </div>
    </FormProvider>
  );
}
