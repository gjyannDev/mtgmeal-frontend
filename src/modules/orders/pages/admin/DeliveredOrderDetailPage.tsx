import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  User,
  Truck,
  Clock,
  ImageIcon,
  Package,
  Calendar,
  Phone,
  Inbox,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetDeliveredOrderById } from "@/modules/orders/queries/orders.queries";
import { capitalizeFirstLetter } from "@/utils/utils";
import { format } from "date-fns";
import { useGetRiderProfileByUserId } from "@/modules/delivery/queries/delivery-board.queries";

export default function DeliveredOrderDetailPage() {
  const { taskId } = useParams();
  const { data: task, isLoading } = useGetDeliveredOrderById(taskId ?? "");

  const riderId =
    typeof task?.assignedRiderId === "string"
      ? task.assignedRiderId
      : (task?.assignedRiderId?._id ?? "");

  const { data: rider } = useGetRiderProfileByUserId(riderId);

  if (isLoading) {
    return (
      <div className="flex flex-col gap-24">
        <Skeleton className="h-8 w-48" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <Skeleton className="h-[400px]" />
          <Skeleton className="h-[400px]" />
        </div>
      </div>
    );
  }

  if (!task) {
    return (
      <div className="flex flex-col gap-24">
        <Link
          to="/admin/my-orders"
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-5 w-5" />
          Back to Orders
        </Link>
        <p>Delivery task not found.</p>
      </div>
    );
  }

  const address = typeof task.addressId === "string" ? null : task.addressId;
  const user = typeof task.userId === "string" ? null : task.userId;

  return (
    <div className="flex flex-col gap-24">
      {/* Header */}
      <div className="flex items-center gap-12">
        <Link
          to="/admin/my-orders"
          className="text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-20 w-20" />
        </Link>
        <div>
          <h1 className="font-display text-2xl">Delivered Order Details</h1>
          <p className="text-muted-foreground text-sm">
            View delivery task information and proof of delivery
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
        {/* Delivery Information Card */}
        <Card className="rounded-2xl shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-6 w-6" />
              Delivery Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Meal Plan</p>
                <p className="font-medium">{task.mealPlanName || "-"}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Status</p>
                <Badge variant="default" className="bg-green-500">
                  {capitalizeFirstLetter(task.taskStatus)}
                </Badge>
              </div>
            </div>

            <Separator />

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">Delivery Date</p>
                  <p className="font-medium">
                    {task.deliveryDate
                      ? format(new Date(task.deliveryDate), "MMMM dd, yyyy")
                      : "-"}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">
                    Delivery Window
                  </p>
                  <p className="font-medium">{task.deliveryWindow}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">Delivery Area</p>
                  <p className="font-medium">{task.deliveryArea}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">Completed At</p>
                  <p className="font-medium">
                    {task.completedAt
                      ? format(new Date(task.completedAt), "MMM dd, yyyy HH:mm")
                      : "-"}
                  </p>
                </div>
              </div>
            </div>

            <Separator />

            <div>
              <p className="text-sm text-muted-foreground mb-2">
                Delivery Notes
              </p>
              <p className="text-sm">{task.notes || "No notes provided"}</p>
            </div>
          </CardContent>
        </Card>

        {/* Customer & Address Card */}
        <Card className="rounded-2xl shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-6 w-6" />
              Customer Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-start gap-3">
              <Inbox className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium">{user?.email || "-"}</p>
              </div>
            </div>

            {address && (
              <>
                <Separator />
                <div>
                  <p className="text-sm text-muted-foreground mb-2">
                    Delivery Address
                  </p>
                  <div className="space-y-1">
                    <p className="font-medium">{address.fullName}</p>
                    <p className="text-sm">{address.line1}</p>
                    {address.line2 && (
                      <p className="text-sm">{address.line2}</p>
                    )}
                    <p className="text-sm">
                      {address.city}, {address.state} {address.postalCode}
                    </p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Phone className="h-4 w-4" />
                      {address.phone}
                    </div>
                  </div>
                </div>
              </>
            )}

            <Separator />

            {/* Rider Information */}
            <div>
              <p className="text-sm text-muted-foreground mb-3 flex items-center gap-2">
                <Truck className="h-5 w-5" />
                Rider Information
              </p>
              {rider ? (
                <div className="space-y-1 ml-7">
                  <p className="font-medium">{rider.riderName}</p>
                  <p className="text-sm text-muted-foreground">
                    {rider.phoneNumber}
                  </p>
                  {rider.vehicleType && (
                    <p className="text-sm">
                      {rider.vehicleType} - {rider.vehiclePlateNumber}
                    </p>
                  )}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground ml-7">
                  No rider assigned
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Proof of Delivery Card */}
        <Card className="rounded-2xl shadow-sm lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ImageIcon className="h-6 w-6" />
              Proof of Delivery
            </CardTitle>
          </CardHeader>
          <CardContent>
            {task.proofOfDeliveryUrl ? (
              <div className="flex flex-col items-center gap-4">
                <img
                  src={task.proofOfDeliveryUrl}
                  alt="Proof of Delivery"
                  className="max-w-md rounded-lg shadow-md"
                />
                <a
                  href={task.proofOfDeliveryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline text-sm"
                >
                  Open in new tab
                </a>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                <ImageIcon className="h-16 w-16 mb-4" />
                <p>No proof of delivery image uploaded</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
