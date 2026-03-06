import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type {
  AdminProfile,
  RiderProfile,
  StaffUser,
} from "../../types/user.types";
import { toISODate } from "@/utils/date.utils";

interface StaffDetailsDialogProps {
  open: boolean;
  onClose: () => void;
  user: StaffUser | null;
}

export function StaffDetailsDialog({
  open,
  onClose,
  user,
}: StaffDetailsDialogProps) {
  if (!user) return null;

  const isRider = user.role === "rider";
  const profile = user.profile;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Staff Details</DialogTitle>
          <DialogDescription>
            Detailed information about the staff member
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Account Information */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold">Account Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium">{user.email}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Role</p>
                <Badge className="capitalize">{user.role}</Badge>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Verified</p>
                <Badge variant={user.verified ? "default" : "secondary"}>
                  {user.verified ? "Yes" : "No"}
                </Badge>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Created At</p>
                <p className="font-medium">{toISODate(user.createdAt)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Last Login</p>
                <p className="font-medium">
                  {user.lastLoginAt ? toISODate(user.lastLoginAt) : "Never"}
                </p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Profile Information */}
          {profile && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Profile Information</h3>
                <Badge variant={profile.isActive ? "default" : "destructive"}>
                  {profile.isActive ? "Active" : "Inactive"}
                </Badge>
              </div>

              {isRider ? (
                // Rider Profile
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Rider Name</p>
                    <p className="font-medium">
                      {(profile as RiderProfile).riderName || "-"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Phone Number
                    </p>
                    <p className="font-medium">{profile.phoneNumber || "-"}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Vehicle Type
                    </p>
                    <p className="font-medium">
                      {(profile as RiderProfile).vehicleType || "-"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Plate Number
                    </p>
                    <p className="font-medium">
                      {(profile as RiderProfile).vehiclePlateNumber || "-"}
                    </p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-sm text-muted-foreground mb-2">
                      Delivery Areas
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {(profile as RiderProfile).deliveryAreas.length > 0 ? (
                        (profile as RiderProfile).deliveryAreas.map((area) => (
                          <Badge key={area} variant="outline">
                            {area}
                          </Badge>
                        ))
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </div>
                  </div>
                  <div className="col-span-2">
                    <p className="text-sm text-muted-foreground mb-2">
                      Available Windows
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {(profile as RiderProfile).availableWindows.length > 0 ? (
                        (profile as RiderProfile).availableWindows.map(
                          (window) => (
                            <Badge
                              key={window}
                              variant="secondary"
                              className="uppercase"
                            >
                              {window}
                            </Badge>
                          ),
                        )
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                // Admin/Kitchen Profile
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Full Name</p>
                    <p className="font-medium">
                      {(profile as AdminProfile).fullName || "-"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Phone Number
                    </p>
                    <p className="font-medium">{profile.phoneNumber || "-"}</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {!profile && (
            <div className="text-center text-muted-foreground py-4">
              No profile information available
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
