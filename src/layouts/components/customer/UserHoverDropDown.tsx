import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { navigate } from "@/lib/navigation";
import { useSignout } from "@/modules/auth/hooks/auth.hooks";
import { useCheckoutSelectionStore } from "@/modules/meal-plans/stores/plan-selection.store";
import { useSubscriptionStore } from "@/modules/orders/stores/orders.store";
import { useAuthUserStore } from "@/modules/user/stores/user.stores";
import { LogOutIcon, User } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function UserHoverDropDown() {
  const [open, setOpen] = useState(false);

  const { mutate: signOut } = useSignout();
  const { clearUser } = useAuthUserStore();
  const { clearSelection } = useCheckoutSelectionStore();
  const { clearSubscription } = useSubscriptionStore();

  const handleSignOut = () => {
    clearUser();
    clearSelection();
    clearSubscription();
    signOut();
    navigate("/signin");
  };

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <button className="cursor-pointer flex items-center">
          <User />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent side="bottom" align="start">
        <DropdownMenuLabel>My Account</DropdownMenuLabel>

        <DropdownMenuGroup>
          <DropdownMenuItem>
            <Link to="/profile?tab=profile" onClick={() => setOpen(false)}>
              Profile
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Link to="/profile?tab=preferences" onClick={() => setOpen(false)}>
              Preferences
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Link to="/profile?tab=security" onClick={() => setOpen(false)}>
              Security
            </Link>
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuItem onClick={handleSignOut}>
            <div className="flex items-center gap-2">
              <LogOutIcon className="size-16" />
              <span className="text-sm">Sign out</span>
            </div>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
