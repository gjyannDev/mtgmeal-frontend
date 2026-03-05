import { Helmet } from "react-helmet-async";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DateSelectField } from "@/my-components/date/DateSelectField";
import {
  formatToShortDateLuxon,
  getCurrentFormattedDate,
  isPastDate,
} from "@/utils/date.utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarIcon, StoreIcon, AlertTriangle } from "lucide-react";
import { FormProvider, useForm } from "react-hook-form";
import TodayViewTab from "../../components/tabs/TodayViewTab";
import { DKVTableFilterSchema } from "../../orders.schema";
import { tabTriggerClass } from "@/constants/classNames";
import StorePickUpTab from "@/modules/delivery/components/tabs/StorePickUpTab";

export default function DailyKitcheViewPage() {
  const form = useForm({
    resolver: zodResolver(DKVTableFilterSchema),
    defaultValues: {
      kitchenDate: getCurrentFormattedDate(),
      deliveryArea: "",
      deliveryWindow: "",
      customerNotes: "",
    },
  });

  const {
    control,
    watch,
    formState: { errors },
  } = form;

  const kitchenDate = watch("kitchenDate");

  const isKitchenDatePast = isPastDate(kitchenDate);
  const formatedKitchenDay = formatToShortDateLuxon(kitchenDate, 1);

  return (
    <>
      <Helmet>
        <title>Daily Kitchen View | MTG Meal</title>
      </Helmet>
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
            <div className="flex flex-col gap-1">
              <p className="font-body">
                {`Cooking for ${
                  formatedKitchenDay
                    ? formatedKitchenDay
                    : "please select a date"
                } (serve date).`}
              </p>
              {isKitchenDatePast && (
                <p className="flex items-center gap-1 text-xs text-amber-600">
                  <AlertTriangle className="h-3 w-3" />
                  Viewing a past kitchen day.
                </p>
              )}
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
            <TabsContent value="storePickupBoard">
              <StorePickUpTab />
            </TabsContent>
          </Tabs>
        </div>
      </FormProvider>
    </>
  );
}
