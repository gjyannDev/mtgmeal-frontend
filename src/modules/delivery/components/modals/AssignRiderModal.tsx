import { SelectField } from "@/my-components/form/SelectField";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { User2, MapPin, Truck, Phone, Clock, User } from "lucide-react";
import type {
  AssignRiderModalParams,
  AssignModalFormValues,
} from "@/modules/delivery/types/delivery-board.types";
import {
  useCreateAndAssignTasks,
  useGetRiderProfileByUserId,
} from "@/modules/delivery/queries/delivery-board.queries";
import { EmptyStateSmallPage } from "@/my-components/empty/EmptyStateSmallPage";
import { useMutationCallbacks } from "@/hooks/use-mutation-callbacks";
import { toast } from "sonner";

export default function AssignRiderModal({
  riders,
  deliveryDate,
  deliveryArea,
  deliveryWindow,
  onClose,
}: AssignRiderModalParams) {
  const { buildCallbacks } = useMutationCallbacks({
    entityName: "Assigned Task",
    onClose,
  });

  const form = useForm<AssignModalFormValues>({
    defaultValues: { riderId: undefined },
  });

  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
  } = form;

  const riderId = watch("riderId") ?? "";

  const { data: riderData } = useGetRiderProfileByUserId(riderId);
  const { mutateAsync: createAndAssignRider } = useCreateAndAssignTasks();

  const onSubmit = async (data: AssignModalFormValues) => {
    const riderIdStr = data.riderId ?? riderId ?? "";

    const callbacks = buildCallbacks("Assigned", riderIdStr);

    try {
      const res = await createAndAssignRider({
        ...data,
        deliveryDate,
        deliveryArea,
        deliveryWindow,
        riderId: riderIdStr,
      });

      if (res && (res.createdTasks ?? 0) > 0) {
        callbacks.onSuccess?.();
      } else {
        toast.error("No tasks were created for the selected filters.");
      }
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (e) {
      callbacks.onError?.();
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-32 mt-12"
    >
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

      <div className="flex flex-col gap-16">
        {riderData ? (
          <div className="space-y-2">
            <h2 className="font-display">Rider Details</h2>
            <Card className="rounded-lg shadow-sm p-16">
              <CardContent className="p-4">
                <div className="flex flex-col gap-12">
                  <div className="flex items-center gap-3">
                    <span className="shrink-0">
                      <User2 className="h-5 w-5 text-muted-foreground" />
                    </span>
                    <div>
                      <p className="text-sm text-muted-foreground">Rider</p>
                      <p className="font-medium text-sm">
                        {riderData.riderName}
                      </p>
                    </div>
                  </div>

                  <Separator />

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="flex items-center gap-3">
                      <span className="shrink-0">
                        <Phone className="h-5 w-5 text-muted-foreground" />
                      </span>
                      <div>
                        <p className="text-sm text-muted-foreground">Phone</p>
                        <p className="font-medium text-sm">
                          {riderData.phoneNumber}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="shrink-0">
                        <Truck className="h-5 w-5 text-muted-foreground" />
                      </span>
                      <div>
                        <p className="text-sm text-muted-foreground">Vehicle</p>
                        <p className="font-medium text-sm">{`${riderData.vehicleType} • ${riderData.vehiclePlateNumber}`}</p>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="flex items-center gap-3">
                      <span className="shrink-0">
                        <MapPin className="h-5 w-5 text-muted-foreground" />
                      </span>
                      <div>
                        <p className="text-sm text-muted-foreground">
                          Delivery Areas
                        </p>
                        <p className="font-medium text-sm">
                          {(riderData.deliveryAreas || []).join(", ")}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="shrink-0">
                        <Clock className="h-5 w-5 text-muted-foreground" />
                      </span>
                      <div>
                        <p className="text-sm text-muted-foreground">
                          Available Windows
                        </p>
                        <p className="font-medium text-sm">
                          {(riderData.availableWindows || []).join(", ")}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          <EmptyStateSmallPage
            icon={<User size={44} />}
            title="Please select a rider"
            description="Choose a rider to see the rider information before assigning them to a tasks."
          />
        )}

        <div className="flex gap-2 justify-between">
          <div></div>
          <Button type="submit" size="sm">
            Assign Rider
          </Button>
        </div>
      </div>
    </form>
  );
}
