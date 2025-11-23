import Logo from "@/assets/images/mtgmeal-logo-white.svg";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Item } from "@/components/ui/item";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import PlaceHolderImage from "@/modules/auth/assets/images/user-placeholder.png";
import { useAdminHeaderStore } from "@/modules/dashboard/stores/admin-dashboard-store";
import type { HeaderChangeParams } from "@/modules/dashboard/types/dashboard.types";
import { useAuthUser } from "@/modules/user/hooks/user.hooks";
import {
  Bell,
  Box,
  ChevronRight,
  ClipboardList,
  Home,
  LogOut,
  Settings,
  ShoppingCart,
  SquareMenu,
  UserCog,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

const mainItems = [
  {
    title: "Dashboard",
    key: "dashboard",
    url: "/admin",
    icon: Home,
  },
  {
    title: "Menu & Plan",
    key: "meal",
    icon: SquareMenu,
    children: [
      {
        title: "Meal Plan Builder",
        description: "Create categories and manage tiers.",
        key: "meal-plans-categories",
        url: "/admin/meal-plan-builder",
      },
      {
        title: "Weekly Menu Builder",
        description: "Description",
        key: "weekly-builder",
        url: "#",
      },
    ],
  },
  {
    title: "Orders",
    key: "orders",
    icon: ClipboardList,
    children: [
      {
        title: "Daily Kitchen View",
        description: "Description",
        key: "daily-view",
        url: "#",
      },
      {
        title: "My Orders",
        description: "Description",
        key: "my-orders",
        url: "#",
      },
    ],
  },
  {
    title: "Inventory",
    key: "inventory",
    icon: Box,
    children: [
      {
        title: "Items Library",
        description: "Description",
        key: "inventory-items",
        url: "#",
      },
      {
        title: "Meal Library",
        description: "Description",
        key: "inventory-meals",
        url: "#",
      },
    ],
  },
  {
    title: "Customer",
    description: "Description",
    key: "customer",
    url: "#",
    icon: Users,
  },
  {
    title: "Users",
    description: "Description",
    key: "users",
    url: "#",
    icon: UserCog,
  },
  {
    title: "Sales",
    key: "sales",
    icon: ShoppingCart,
    children: [
      {
        title: "Sales Transactions",
        description: "Description",
        key: "sales-transactions",
        url: "/admin/sales",
      },
      {
        title: "Reports",
        description: "Description",
        key: "sales-reports",
        url: "#",
      },
    ],
  },
];

const secondaryItems = [
  {
    title: "Notifications",
    description: "Description",
    key: "notifications",
    url: "#",
    icon: Bell,
  },
  {
    title: "Settings",
    description: "Description",
    key: "settings",
    url: "#",
    icon: Settings,
  },
];

export function AppSidebar() {
  const { data: user } = useAuthUser();
  const setTitle = useAdminHeaderStore((state) => state.setTitle);
  const setTitleDesription = useAdminHeaderStore((state) => state.setTitleDes);

  const handleHeaderChange = ({ title, description }: HeaderChangeParams) => {
    setTitle(title);
    setTitleDesription(description ?? "");
  };

  return (
    <Sidebar>
      <SidebarContent className="flex h-full flex-col overflow-hidden bg-[#07171F] text-white">
        <SidebarHeader>
          <img src={Logo} className="w-132" />{" "}
        </SidebarHeader>

        <div className="flex-1 overflow-y-auto flex flex-col scroll-area">
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu className="flex flex-col gap-1">
                {mainItems.map((item) => {
                  const Icon = item.icon;

                  if (item.children) {
                    return (
                      <SidebarMenuItem key={item.key}>
                        <Collapsible className="group/collapsible">
                          <CollapsibleTrigger asChild>
                            <SidebarMenuButton
                              size="lg"
                              className="flex h-10 items-center gap-3 rounded-lg px-3 text-[13px] font-medium"
                            >
                              <Icon className="h-5 w-5" />
                              <span className="truncate">{item.title}</span>

                              <ChevronRight className="ml-auto h-4 w-4 text-sidebar-default transition-transform group-data-[state=open]/collapsible:rotate-90" />
                            </SidebarMenuButton>
                          </CollapsibleTrigger>

                          <CollapsibleContent>
                            <SidebarMenuSub>
                              {item.children.map((sub) => (
                                <SidebarMenuSubItem key={sub.key}>
                                  <SidebarMenuSubButton
                                    asChild
                                    className="text-sm"
                                    onClick={() =>
                                      handleHeaderChange({
                                        title: sub.title,
                                        description: sub.description ?? "",
                                      })
                                    }
                                  >
                                    <Link to={sub.url}>{sub.title}</Link>
                                  </SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                              ))}
                            </SidebarMenuSub>
                          </CollapsibleContent>
                        </Collapsible>
                      </SidebarMenuItem>
                    );
                  }

                  return (
                    <SidebarMenuItem key={item.key}>
                      <SidebarMenuButton
                        asChild
                        size="lg"
                        className="flex h-10 items-center gap-3 rounded-lg px-3 text-[13px]"
                        onClick={() =>
                          handleHeaderChange({
                            title: item.title,
                            description: item.description ?? "",
                          })
                        }
                      >
                        <Link to={item.url ?? "#"}>
                          <Icon className="h-5 w-5" />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>

              <SidebarSeparator className="my-5 opacity-40" />

              <SidebarMenu className="flex flex-col gap-1">
                {secondaryItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <SidebarMenuItem key={item.key}>
                      <SidebarMenuButton
                        asChild
                        size="lg"
                        className="flex h-9 items-center gap-3 rounded-lg px-3 text-[13px]"
                      >
                        <Link to={item.url}>
                          <Icon className="h-4 w-4" />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}

                <SidebarMenuItem>
                  <SidebarMenuButton
                    size="lg"
                    className="flex h-9 items-center gap-3 rounded-lg px-3 text-[13px] text-red-400/80 hover:bg-red-500/10 hover:text-red-400"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Sign out</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </div>

        <SidebarFooter className="px-3 pb-5">
          <Item className="flex items-center gap-3 rounded-lg px-2 py-3">
            <Avatar className="h-9 w-9">
              <AvatarImage src={PlaceHolderImage} />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <div className="flex flex-col font-body">
              <p className="text-sm text-white">{"MTG Admin"}</p>
              <p className="text-xs text-placeholder-subtle">{user?.email}</p>
            </div>
          </Item>
        </SidebarFooter>
      </SidebarContent>
    </Sidebar>
  );
}
