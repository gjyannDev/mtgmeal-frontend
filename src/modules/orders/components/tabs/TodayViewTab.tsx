import { useGetAllDeliveryArea } from "@/modules/user/queries/address.queries";
import { SelectField } from "@/my-components/form/SelectField";
import { DataTable } from "@/my-components/ui/data-table";
import { DataTablePagination } from "@/my-components/ui/data-table-paginated";
import { mapDeliveryAreasToOptions } from "@/utils/select-options.utils";
import { getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { useState } from "react";
import { useFormContext } from "react-hook-form";
import { useGetDKVOrdersTableData } from "../../queries/orders.queries";
import { kitchenViewColumns } from "../table/kitchen-view.columns";
import type { DKVTableFilterValueTypes } from "@/modules/orders/types/orders.types";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { tabTriggerClass } from "@/constants/classNames";
import { ChefHat, CookingPot } from "lucide-react";
import { aggregatedIngredientsColumns } from "@/modules/orders/components/table/aggregated-ingredient.columns";

export default function TodayViewTab() {
  const {
    formState: { errors },
    control,
    watch,
  } = useFormContext<DKVTableFilterValueTypes>();

  const kitchenDate = watch("kitchenDate");
  const deliveryArea = watch("deliveryArea");
  const deliveryWindow = watch("deliveryWindow");

  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(10);

  const { data: getAllDeliveryArea } = useGetAllDeliveryArea();
  const { data: DKVData } = useGetDKVOrdersTableData({
    kitchenDate,
    deliveryArea,
    deliveryWindow,
    pageIndex,
    pageSize,
  });
  const deliveryAreaOptions = mapDeliveryAreasToOptions(getAllDeliveryArea);

  const customerOrdersTable = useReactTable({
    data: DKVData?.ordersData.rows ?? [],
    columns: kitchenViewColumns,
    pageCount: DKVData
      ? Math.ceil(DKVData.ordersData.totalCount / pageSize)
      : 0,
    state: { pagination: { pageIndex, pageSize } },
    manualPagination: true,
    getCoreRowModel: getCoreRowModel(),
    onPaginationChange: (updater) => {
      const newState =
        typeof updater === "function"
          ? updater({ pageIndex, pageSize })
          : updater;
      setPageIndex(newState.pageIndex);
      setPageSize(newState.pageSize);
    },
  });

  const aggregatedIngredientsTable = useReactTable({
    data: DKVData?.aggregatedIngredientsData.rows ?? [],
    columns: aggregatedIngredientsColumns,
    pageCount: DKVData
      ? Math.ceil(DKVData.aggregatedIngredientsData.totalCount / pageSize)
      : 0,
    state: { pagination: { pageIndex, pageSize } },
    manualPagination: true,
    getCoreRowModel: getCoreRowModel(),
    onPaginationChange: (updater) => {
      const newState =
        typeof updater === "function"
          ? updater({ pageIndex, pageSize })
          : updater;
      setPageIndex(newState.pageIndex);
      setPageSize(newState.pageSize);
    },
  });

  return (
    <div>
      <div>{/* Put the cards in here */}</div>
      <div>{/* Put the second cards in here */}</div>
      <div className="flex flex-col gap-24 pt-12">
        <div className="flex items-start justify-between">
          <div className="flex gap-32">
            <SelectField
              name="deliveryArea"
              label="Delivery Area"
              control={control}
              placeholder="Select area"
              options={deliveryAreaOptions}
              error={errors.deliveryArea?.message}
              width="w-[188px]"
              isClearable
            />
            <SelectField
              name="deliveryWindow"
              label="Delivery Window"
              control={control}
              placeholder="Select window"
              options={[
                { value: "AM", label: "AM" },
                { value: "PM", label: "PM" },
              ]}
              error={errors.deliveryWindow?.message}
              width="w-[188px]"
              isClearable
            />
          </div>
          <div></div>
        </div>
        <div className="flex flex-col gap-12">
          <div className="space-y-3">
            <Tabs defaultValue="customerOrders">
              <TabsList className="flex gap-24 bg-transparent justify-between border-none shadow-none p-0 ">
                <TabsTrigger
                  key="customerOrders"
                  value="customerOrders"
                  className={tabTriggerClass}
                >
                  <CookingPot />
                  Customer Orders
                </TabsTrigger>
                <TabsTrigger
                  key="aggregatedIngredients"
                  value="aggregatedIngredients"
                  className={tabTriggerClass}
                >
                  <ChefHat />
                  Aggregated Ingredients
                </TabsTrigger>
              </TabsList>
              <TabsContent
                value="customerOrders"
                className="flex flex-col gap-12"
              >
                <h3 className="font-display">Today Customer Orders Table</h3>
                <DataTable
                  table={customerOrdersTable}
                  noDataMessage={
                    !kitchenDate ? "Please select a date." : undefined
                  }
                />
                <DataTablePagination table={customerOrdersTable} />
              </TabsContent>
              <TabsContent
                value="aggregatedIngredients"
                className="flex flex-col gap-12"
              >
                <h3 className="font-display">Order Ingredient Totals Table</h3>
                <DataTable
                  table={aggregatedIngredientsTable}
                  noDataMessage={
                    !kitchenDate ? "Please select a date." : undefined
                  }
                />
                <DataTablePagination table={aggregatedIngredientsTable} />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
