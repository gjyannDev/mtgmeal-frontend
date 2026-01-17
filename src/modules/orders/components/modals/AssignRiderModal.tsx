import type { SelectOption } from "@/modules/inventory/types/inventory.types";
import { SelectField } from "@/my-components/form/SelectField";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";

export type AssignRiderModalParams = {
  riders: SelectOption[];
};

type FormValues = {
  riderId?: string;
};

export default function AssignRiderModal({ riders }: AssignRiderModalParams) {
  const form = useForm<FormValues>({ defaultValues: { riderId: undefined } });
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = form;

  const onSubmit = (data: FormValues) => {
    console.log("selected rider", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <SelectField
        name="riderId"
        label="Rider"
        control={control}
        placeholder="Select rider"
        options={riders}
        error={errors.riderId?.message}
        width="w-[300px]"
        isClearable
      />

      <div className="flex gap-2">
        <Button type="submit">Assign</Button>
      </div>
    </form>
  );
}
