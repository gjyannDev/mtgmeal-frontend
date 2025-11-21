import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { navigate } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { useAuthUser, useSignout } from "@/modules/user/hooks/user.hooks";
import { LogOutIcon, Menu, ShoppingBag, User } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Logo from "../assets/images/mtgmeal-logo.svg";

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
  const [open, setOpen] = useState(false);

  const { data: user } = useAuthUser();
  const { mutate: signOut } = useSignout();

  const handleUserIconClick = (e: React.MouseEvent) => {
    e.preventDefault();

    navigate("/profile");
  };

  return (
    <header className="top-0 z-50 main-container py-16">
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
                  <Link to="/">About us</Link>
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
                  <Link to="/">Weekly Menu</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              {user && (
                <NavigationMenuItem>
                  <NavigationMenuLink
                    asChild
                    className={`${navigationMenuTriggerStyle()} no-bg`}
                  >
                    <Link to="/">My Orders</Link>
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
              <ShoppingBag />
              {user ? (
                <DropdownMenu open={open} onOpenChange={setOpen}>
                  <DropdownMenuTrigger asChild>
                    <div
                      onMouseEnter={() => setOpen(true)}
                      onMouseLeave={() => setOpen(false)}
                      onClick={(e) => handleUserIconClick(e)}
                      className="cursor-pointer flex items-center"
                    >
                      <User />
                    </div>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent
                    side="bottom"
                    align="start"
                    onMouseEnter={() => setOpen(true)}
                    onMouseLeave={() => setOpen(false)}
                  >
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuGroup>
                      <DropdownMenuItem>
                        <Link to="">Profile</Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Link to="">Preferences</Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Link to="">Security</Link>
                      </DropdownMenuItem>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuGroup>
                      <DropdownMenuItem asChild onClick={() => signOut()}>
                        <div className="flex items-center gap-2">
                          <LogOutIcon className="size-16" />
                          <span className="text-sm">Sign out</span>
                        </div>
                      </DropdownMenuItem>
                    </DropdownMenuGroup>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link to="/signin">
                  <User />
                </Link>
              )}
            </div>
            <Button variant="default" size="md">
              <Link to="">Order Now</Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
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
