import { Button } from "@/components/ui/button";
import { FieldGroup, FieldSet } from "@/components/ui/field";
import { navigate } from "@/lib/navigation";
import {
  WeeklyMenuSchema,
  type WeeklyMenuFormValues,
} from "@/modules/meal-plans/meal-plans.schema";
import { useGetAllMealPlanCategory } from "@/modules/meal-plans/queries/meal.plan.queries";
import { SelectField } from "@/my-components/form/StatusSelectField";
import { mapMealPlanCategoryToOptions } from "@/utils/select-options.utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

export default function WeeklyMenuCreatePage() {
  const form = useForm<WeeklyMenuFormValues>({
    resolver: zodResolver(WeeklyMenuSchema),
    defaultValues: {
      mealPlanId: "",
      weekStart: "",
      weekEnd: "",
      status: undefined,
      days: [],
    },
  });

  const {
    handleSubmit,
    formState: { errors },
    control,
  } = form;

  const { data: mealPlanCategories } = useGetAllMealPlanCategory();
  const mealPlanOptions = mapMealPlanCategoryToOptions(mealPlanCategories);

  const handleOnSubmit = (data: WeeklyMenuFormValues) => {
    console.log(data);
  };

  return (
    <section className="flex flex-col h-full">
      <div className="flex-1 scroll-area">
        <form
          onSubmit={handleSubmit(handleOnSubmit)}
          className="flex flex-col gap-24 font-body"
        >
          <FieldSet>
            <FieldGroup className="flex flex-row gap-72">
              <div className="flex flex-col gap">
                <h1 className="font-display">Menu Details</h1>
                <p className="font-body text-black-secondary text-sm">
                  Enter details of the menu
                </p>
              </div>
              <div className="flex flex-col gap-24">
                <SelectField
                  name="mealPlanId"
                  label="Meal Plan"
                  control={control}
                  placeholder="Select meal plan"
                  options={mealPlanOptions}
                  error={errors.mealPlanId?.message}
                  width="w-[424px]"
                  isClearable
                />
                <div>
                  <SelectField
                    name="status"
                    label="Status"
                    control={control}
                    placeholder="Select status"
                    options={[
                      { value: "draft", label: "Draft" },
                      { value: "published", label: "Published" },
                    ]}
                    error={errors.status?.message}
                    width="w-[224px]"
                    isClearable
                  />
                </div>
              </div>
            </FieldGroup>
          </FieldSet>
          <div className="flex flex-row gap-12">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => navigate("/admin/weekly-menu-builder")}
            >
              Cancel
            </Button>
            <Button data-testid="submit-item-btn" type="submit" size="sm">
              Create Menu
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
