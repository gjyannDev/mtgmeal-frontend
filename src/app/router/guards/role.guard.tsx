import { Spinner } from "@/components/ui/spinner";
import { useAuthUser } from "@/modules/user/queries/user.queries";
import { type RoleGuardParams } from "@/modules/user/types/user.types";
import UnauthorizedPage from "@/pages/UnauthorizedPage";
import { Navigate, Outlet, useLocation } from "react-router-dom";

function RoleGuard({ requiredRole, signInPath }: RoleGuardParams) {
  const { data: user, isLoading } = useAuthUser();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Spinner />
      </div>
    );
  }

  if (!user) {
    return (
      <Navigate
        to={signInPath}
        replace
        state={{ redirectUrl: location.pathname }}
      />
    );
  }

  const allowedRoles = Array.isArray(requiredRole)
    ? requiredRole
    : [requiredRole];

  if (!allowedRoles.includes(user.role)) {
    return <UnauthorizedPage />;
  }

  return <Outlet />;
}

export default RoleGuard;
