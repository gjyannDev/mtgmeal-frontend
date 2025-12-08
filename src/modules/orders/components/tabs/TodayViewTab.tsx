import { useGetAllDeliveryArea } from "@/modules/user/hooks/address.hooks";
import { SelectField } from "@/my-components/form/StatusSelectField";
import { mapDeliveryAreasToOptions } from "@/utils/select-options.utils";
import { useFormContext } from "react-hook-form";
import type { DKVTableFilterValueTypes } from "../../orders.schema";

export default function TodayViewTab() {
  const {
    formState: { errors },
    control,
  } = useFormContext<DKVTableFilterValueTypes>();

  const { data: getAllDeliveryArea } = useGetAllDeliveryArea();
  const deliveryAreaOptions = mapDeliveryAreasToOptions(getAllDeliveryArea);

  return (
    <div>
      <div>{/* Put the cards in here */}</div>
      <div>{/* Put the second cards in here */}</div>
      <div className="flex flex-col gap-24 pt-32">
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
            />
          </div>
          <div></div>
        </div>
        <div className="flex flex-col gap-12">
          <h3 className="font-display">Customer Orders</h3>
          <div className="space-y-3">
              
          </div>
        </div>
      </div>
    </div>
  );
}
