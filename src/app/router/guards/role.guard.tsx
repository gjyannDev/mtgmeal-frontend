import { Spinner } from "@/components/ui/spinner";
import { useAuthUser } from "@/modules/user/hooks/user.hooks";
import type { RoleGuardParams } from "@/modules/user/types/user.types";
import UnauthorizedPage from "@/pages/UnauthorizedPage";
import { Navigate, Outlet, useLocation } from "react-router-dom";

function RoleGuard({ allowedRoles }: RoleGuardParams) {
  const { data: user, isLoading } = useAuthUser();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="">
        <Spinner />
      </div>
    );
  }

  if (!user) {
    return (
      <Navigate
        to="/signin"
        replace
        state={{ redirectUrl: location.pathname }}
      />
    );
  }

  if (!allowedRoles.includes(user.role)) {
    return <UnauthorizedPage />;
  }

  return <Outlet />;
}

export default RoleGuard;
