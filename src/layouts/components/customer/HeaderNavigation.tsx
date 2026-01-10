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
import { cn } from "@/lib/utils";
import { UserRoleEnum } from "@/modules/user/types/user.types";
import { SmartHeader } from "@/my-components/SmartHeader";
import { Menu, ShoppingBag, User } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import UserHoverDropDown from "./UserHoverDropDown";
import { useAuthUserStore } from "@/modules/user/stores/user.stores";
import { useUserCart } from "@/modules/meal-plans/stores/use-user-cart";

export default function HeaderNavigation() {
  const meal_plans = [
    {
      title: "High-Protein",
      to: "/meal-plans/high-protein",
      desc: "Muscle-leaning menu, higher macros.",
    },
    {
      title: "Lifestyle Plan",
      to: "/meal-plans/lifestyle",
      desc: "Balanced everyday meals.",
    },
  ];

  const { user } = useAuthUserStore();
  const { cart } = useUserCart();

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
                      {meal_plans.map((meal) => (
                        <ListItem
                          key={meal.title}
                          title={meal.title}
                          to={meal.to}
                        >
                          {meal.desc}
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
            <div className="lg:hidden">
              <Menu />
            </div>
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
