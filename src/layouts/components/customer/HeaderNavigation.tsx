import Logo from "@/assets/images/mtgmeal-logo.svg";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { useSignout } from "@/modules/auth/hooks/auth.hooks";
import { useCheckoutSelectionStore } from "@/modules/meal-plans/stores/plan-selection.store";
import { useUserCart } from "@/modules/meal-plans/stores/use-user-cart";
import { useSubscriptionStore } from "@/modules/orders/stores/orders.store";
import { useAuthUserStore } from "@/modules/user/stores/user.stores";
import { UserRoleEnum } from "@/modules/user/types/user.types";
import { SmartHeader } from "@/my-components/SmartHeader";
import { navigate } from "@/lib/navigation";
import { useGetAllMealPlanCategory } from "@/modules/meal-plans/queries/meal.plan.queries";
import {
  Home,
  Info,
  LogOut,
  Menu,
  ShoppingBag,
  User,
  UtensilsCrossed,
  CalendarDays,
  ClipboardList,
  UserCircle,
  Shield,
  Settings,
} from "lucide-react";
import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import UserHoverDropDown from "./UserHoverDropDown";

export default function HeaderNavigation() {
  const { user } = useAuthUserStore();
  const { cart } = useUserCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const { data: mealPlanCategories, isLoading: isMealPlansLoading } =
    useGetAllMealPlanCategory();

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
    setMobileOpen(false);
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <SmartHeader>
      <header className="top-0 z-50 main-container py-16 md:sticky md:bg-background">
        <div className="flex items-center justify-between">
          <Link to="/">
            <img src={Logo} alt="MTG Meal Logo" className="w-132 " />
          </Link>

          <nav className="hidden lg:block">
            <NavigationMenu className="">
              <NavigationMenuList className="flex gap-24">
                <NavigationMenuItem>
                  <NavigationMenuLink
                    asChild
                    className={`${navigationMenuTriggerStyle()} no-bg`}
                  >
                    <NavLink
                      to=""
                      className={({ isActive }) =>
                        cn(isActive && "text-foreground")
                      }
                    >
                      Home
                    </NavLink>
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink
                    asChild
                    className={`${navigationMenuTriggerStyle()} no-bg`}
                  >
                    <Link to="/about-us">About us</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>
                    <Link to="/meal-plans">Meal Plans</Link>
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid gap-2 sm:w-[400px] md:w-[500px] md:grid-cols-2 lg:w-[556px]">
                      {!isMealPlansLoading &&
                        mealPlanCategories
                          ?.filter((meal) => meal.status === "active")
                          .map((meal) => (
                            <ListItem
                              key={meal._id}
                              title={meal.mealPlanName}
                              to={`/meal-plans/${meal._id}`}
                            >
                              {meal.description}
                            </ListItem>
                          ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink
                    asChild
                    className={`${navigationMenuTriggerStyle()} no-bg`}
                  >
                    <Link to="/weekly-menu">Weekly Menu</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
                {user?.role === UserRoleEnum.customer && (
                  <NavigationMenuItem>
                    <NavigationMenuLink
                      asChild
                      className={`${navigationMenuTriggerStyle()} no-bg`}
                    >
                      <Link to="/my-orders">My Orders</Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                )}
              </NavigationMenuList>
            </NavigationMenu>
          </nav>

          <div>
            {/* Mobile Navigation */}
            <div className="flex items-center gap-3 lg:hidden">
              <Link
                to="/your-cart"
                aria-label="View cart"
                className="relative inline-flex items-center"
              >
                <ShoppingBag className="size-20" aria-hidden="true" />
                {cart.length > 0 && (
                  <span
                    aria-hidden="true"
                    className="absolute -top-2 -right-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-xs font-medium text-primary-foreground"
                  >
                    {cart.length}
                  </span>
                )}
              </Link>

              <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetTrigger asChild>
                  <button aria-label="Open menu" className="cursor-pointer p-1">
                    <Menu className="size-20" />
                  </button>
                </SheetTrigger>
                <SheetContent side="right" className="w-full sm:w-[400px] p-0">
                  <SheetHeader className="border-b px-5 py-4">
                    <SheetTitle className="flex items-center gap-2">
                      <img src={Logo} alt="MTG Meal Logo" className="w-100" />
                    </SheetTitle>
                  </SheetHeader>

                  <nav className="flex flex-col overflow-y-auto flex-1">
                    {/* Main Nav Links */}
                    <div className="flex flex-col py-2">
                      <MobileNavLink
                        to="/"
                        icon={<Home className="size-16" />}
                        active={isActive("/")}
                        onClose={() => setMobileOpen(false)}
                      >
                        Home
                      </MobileNavLink>
                      <MobileNavLink
                        to="/about-us"
                        icon={<Info className="size-16" />}
                        active={isActive("/about-us")}
                        onClose={() => setMobileOpen(false)}
                      >
                        About Us
                      </MobileNavLink>
                    </div>

                    <Separator />

                    {/* Meal Plans Section */}
                    <div className="flex flex-col py-2">
                      <div className="px-5 py-2">
                        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          Meal Plans
                        </span>
                      </div>
                      <MobileNavLink
                        to="/meal-plans"
                        icon={<UtensilsCrossed className="size-16" />}
                        active={isActive("/meal-plans")}
                        onClose={() => setMobileOpen(false)}
                      >
                        All Plans
                      </MobileNavLink>
                      <MobileNavLink
                        to="/weekly-menu"
                        icon={<CalendarDays className="size-16" />}
                        active={isActive("/weekly-menu")}
                        onClose={() => setMobileOpen(false)}
                      >
                        Weekly Menu
                      </MobileNavLink>
                    </div>

                    <Separator />

                    {/* Customer-only links */}
                    {user?.role === UserRoleEnum.customer && (
                      <>
                        <div className="flex flex-col py-2">
                          <MobileNavLink
                            to="/my-orders"
                            icon={<ClipboardList className="size-16" />}
                            active={isActive("/my-orders")}
                            onClose={() => setMobileOpen(false)}
                          >
                            My Orders
                          </MobileNavLink>
                          <MobileNavLink
                            to="/your-cart"
                            icon={<ShoppingBag className="size-16" />}
                            active={isActive("/your-cart")}
                            onClose={() => setMobileOpen(false)}
                          >
                            My Cart
                            {cart.length > 0 && (
                              <span className="ml-auto inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-xs font-medium text-primary-foreground">
                                {cart.length}
                              </span>
                            )}
                          </MobileNavLink>
                        </div>

                        <Separator />

                        {/* Account Section */}
                        <div className="flex flex-col py-2">
                          <div className="px-5 py-2">
                            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                              Account
                            </span>
                          </div>
                          <MobileNavLink
                            to="/profile?tab=profile"
                            icon={<UserCircle className="size-16" />}
                            active={location.pathname === "/profile"}
                            onClose={() => setMobileOpen(false)}
                          >
                            Profile
                          </MobileNavLink>
                          <MobileNavLink
                            to="/profile?tab=preferences"
                            icon={<Settings className="size-16" />}
                            active={false}
                            onClose={() => setMobileOpen(false)}
                          >
                            Preferences
                          </MobileNavLink>
                          <MobileNavLink
                            to="/profile?tab=security"
                            icon={<Shield className="size-16" />}
                            active={false}
                            onClose={() => setMobileOpen(false)}
                          >
                            Security
                          </MobileNavLink>
                        </div>
                      </>
                    )}
                  </nav>

                  {/* Footer: Auth actions */}
                  <div className="mt-auto border-t p-4">
                    {user?.role === UserRoleEnum.customer ? (
                      <div className="flex gap-2">
                        <Button
                          variant="default"
                          size="md"
                          className="flex-1"
                          asChild
                        >
                          <Link
                            to="/meal-plans"
                            onClick={() => setMobileOpen(false)}
                          >
                            Order Now
                          </Link>
                        </Button>
                        <Button
                          variant="outline"
                          size="md"
                          className="flex-1 gap-2"
                          onClick={handleSignOut}
                        >
                          <LogOut className="size-16" />
                          Sign Out
                        </Button>
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <Button
                          variant="default"
                          size="md"
                          className="flex-1"
                          asChild
                        >
                          <Link
                            to="/meal-plans"
                            onClick={() => setMobileOpen(false)}
                          >
                            Order Now
                          </Link>
                        </Button>
                        <Button
                          variant="outline"
                          size="md"
                          className="flex-1"
                          asChild
                        >
                          <Link
                            to="/signin"
                            onClick={() => setMobileOpen(false)}
                          >
                            Sign In
                          </Link>
                        </Button>
                      </div>
                    )}
                  </div>
                </SheetContent>
              </Sheet>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-2">
              <div className="flex gap-2">
                <Link
                  to="/your-cart"
                  aria-label="View cart"
                  className="relative inline-flex items-center"
                >
                  <ShoppingBag aria-hidden="true" />

                  {/* Visual badge */}
                  {cart.length > 0 && (
                    <span
                      aria-hidden="true"
                      className="absolute -top-2 -right-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-xs font-medium text-primary-foreground"
                    >
                      {cart.length}
                    </span>
                  )}

                  {/* Screen reader live region */}
                  <span className="sr-only" aria-live="polite">
                    {cart.length > 0
                      ? `${cart.length} items in cart`
                      : "Cart is empty"}
                  </span>
                </Link>

                {user?.role === UserRoleEnum.customer ? (
                  <UserHoverDropDown />
                ) : (
                  <Link to="/signin" aria-label="Sign in">
                    <User aria-hidden="true" />
                  </Link>
                )}
              </div>

              <Button asChild variant="default" size="md">
                <Link to="/meal-plans">Order Now</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>
    </SmartHeader>
  );
}

function ListItem({
  title,
  children,
  to,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & { to: string }) {
  return (
    <li {...props}>
      <NavigationMenuLink asChild className="">
        <Link to={to}>
          <div className="text-sm leading-none font-medium">{title}</div>
          <p className="text-muted-foreground line-clamp-2 text-sm leading-snug">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  );
}

function MobileNavLink({
  to,
  icon,
  active,
  onClose,
  children,
  description,
}: {
  to: string;
  icon: React.ReactNode;
  active: boolean;
  onClose: () => void;
  children: React.ReactNode;
  description?: string;
}) {
  return (
    <SheetClose asChild>
      <Link
        to={to}
        onClick={onClose}
        className={cn(
          "flex items-center gap-3 px-5 py-3 text-sm transition-colors hover:bg-muted",
          active && "text-primary font-medium",
        )}
      >
        <span className={cn("text-muted-foreground", active && "text-primary")}>
          {icon}
        </span>
        <div className="flex flex-1 items-center gap-2">
          <div>
            <span>{children}</span>
            {description && (
              <p className="text-xs text-muted-foreground mt-0.5">
                {description}
              </p>
            )}
          </div>
        </div>
      </Link>
    </SheetClose>
  );
}
