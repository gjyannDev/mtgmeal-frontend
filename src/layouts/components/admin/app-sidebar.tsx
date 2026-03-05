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
  SidebarRail,
  SidebarSeparator,
  useSidebar,
} from "@/components/ui/sidebar";
import { navigate } from "@/lib/navigation";
import PlaceHolderImage from "@/modules/auth/assets/images/user-placeholder.png";
import { useSignout } from "@/modules/auth/hooks/auth.hooks";
import {
  MAIN_ITEMS,
  SECONDARY_ITEMS,
} from "@/modules/dashboard/config/admin-navigation.config";
import { useCheckoutSelectionStore } from "@/modules/meal-plans/stores/plan-selection.store";
import { useUnreadCount } from "@/modules/notifications/queries/notification.queries";
import { useSubscriptionStore } from "@/modules/orders/stores/orders.store";
import { useAuthUserStore } from "@/modules/user/stores/user.stores";
import { ChevronRight, LogOut } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

export function AppSidebar() {
  const { mutate: signOut } = useSignout();
  const { clearUser, user } = useAuthUserStore();
  const { clearSelection } = useCheckoutSelectionStore();
  const { clearSubscription } = useSubscriptionStore();
  const { state } = useSidebar();

  const { data: unreadData } = useUnreadCount();
  const unreadCount = unreadData?.count || 0;

  const userRole = user?.role ?? "admin";
  const isCollapsed = state === "collapsed";

  const filteredMainItems = MAIN_ITEMS.filter(
    (item) => !item.roles || item.roles.includes(userRole),
  );
  const filteredSecondaryItems = SECONDARY_ITEMS.filter(
    (item) => !item.roles || item.roles.includes(userRole),
  );

  const handleSignOut = () => {
    signOut(undefined, {
      onSuccess: () => {
        toast.success("Signed out successfully");
        clearUser();
        clearSelection();
        clearSubscription();
        navigate("/admin/signin");
      },
      onError: () => {
        toast.error("Sign out failed. Please try again.");
      },
    });
  };

  return (
    <Sidebar
      collapsible="icon"
      style={
        {
          "--sidebar-width": "200px",
          "--sidebar-width-icon": "3.5rem",
        } as React.CSSProperties
      }
      className="md:[--sidebar-width:220px] lg:[--sidebar-width:260px] h-full"
    >
      <SidebarContent className="flex h-full flex-col bg-[#07171F] text-white">
        <SidebarHeader className="flex overflow-hidden">
          {!isCollapsed && <img src={Logo} className="w-132" />}
        </SidebarHeader>

        <div className="flex-1 overflow-y-auto flex flex-col scroll-area">
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu className="flex flex-col gap-1">
                {filteredMainItems.map((item) => {
                  const Icon = item.icon;

                  if (item.children) {
                    return (
                      <SidebarMenuItem key={item.key}>
                        <Collapsible className="group/collapsible">
                          <CollapsibleTrigger asChild>
                            <SidebarMenuButton size="lg" tooltip={item.title}>
                              <Icon className="h-5 w-5 shrink-0" />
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
                        size="lg"
                        tooltip={item.title}
                        onClick={() => navigate(item.url ?? "#")}
                      >
                        <Icon className="h-5 w-5 shrink-0" />
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>

              <SidebarSeparator className="my-5 opacity-40 group-data-[collapsible=icon]:hidden" />

              <SidebarMenu className="flex flex-col gap-1">
                {filteredSecondaryItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <SidebarMenuItem key={item.key}>
                      <SidebarMenuButton
                        size="lg"
                        tooltip={item.title}
                        onClick={() => navigate(item.url)}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span>{item.title}</span>
                        {item.key === "notifications" && unreadCount > 0 && (
                          <span
                            aria-hidden="true"
                            className="ml-auto inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-semibold text-primary-foreground"
                          >
                            {unreadCount > 99 ? "99+" : unreadCount}
                          </span>
                        )}
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}

                <SidebarMenuItem>
                  <SidebarMenuButton
                    size="lg"
                    tooltip="Sign out"
                    className="text-red-400/80 hover:bg-red-500/10 hover:text-red-400 cursor-pointer"
                    onClick={handleSignOut}
                  >
                    <LogOut className="h-4 w-4 shrink-0" />
                    <span>Sign out</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </div>

        <SidebarFooter className="px-3 pb-5">
          {!isCollapsed && (
            <Item
              className="flex items-center gap-3 rounded-lg px-2 py-3"
              style={{ overflow: "hidden", minWidth: 0 }}
            >
              <Avatar className="h-9 w-9 shrink-0">
                <AvatarImage src={PlaceHolderImage} />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
              <div className="flex flex-col font-body overflow-hidden">
                <p className="text-sm text-white truncate whitespace-nowrap">
                  {"MTG Admin"}
                </p>
                <p className="text-xs text-placeholder-subtle truncate whitespace-nowrap">
                  {user?.email}
                </p>
              </div>
            </Item>
          )}
        </SidebarFooter>
      </SidebarContent>

      <SidebarRail />
    </Sidebar>
  );
}
