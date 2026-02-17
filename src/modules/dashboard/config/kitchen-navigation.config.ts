import {
  Bell,
  ClipboardList,
  Home,
  Settings,
  SquareMenu,
  Truck,
} from "lucide-react";

export const KITCHEN_HEADER_CONFIG: Record<
  string,
  { title: string; description?: string }
> = {
  "/kitchen": {
    title: "Kitchen Dashboard",
    description: "Overview of today's MTG Meal Plan operations.",
  },
  "/kitchen/meal-plan-builder": {
    title: "Meal Plan Builder",
    description: "Create categories and manage calorie tiers and pricing.",
  },
  "/kitchen/weekly-menu-builder": {
    title: "Weekly Menu Builder",
    description: "Plan and manage the weekly menu for all meal plans.",
  },
  "/kitchen/weekly-menu-builder/create-menu": {
    title: "Create Weekly Menu",
    description: "Create new menu for this week.",
  },
  "/kitchen/daily-kitchen-view": {
    title: "Daily Kitchen View",
    description: "See the overall insights for the current day.",
  },
  "/kitchen/delivery-board": {
    title: "Delivery Board",
    description: "Manage delivery tasks and assign riders.",
  },
  "/kitchen/route-optimizer": {
    title: "Route Optimizer",
    description: "Optimize delivery routes with map visualization.",
  },
  "/kitchen/rider-tracking": {
    title: "Rider Tracking",
    description: "Real-time location tracking of online riders.",
  },
  "/kitchen/notifications": {
    title: "Notifications",
    description: "Manage notifications.",
  },
  "/kitchen/settings": {
    title: "Settings",
    description:
      "Configure your application settings, business information, and delivery areas.",
  },
  "/kitchen/my-orders": {
    title: "My Orders",
    description:
      "View delivered orders and manage subscription cancellation requests",
  },
  "/kitchen/my-orders/cancellations/:requestId": {
    title: "My Orders",
    description:
      "View delivered orders and manage subscription cancellation requests",
  },
};

export const KITCHEN_MAIN_ITEMS = [
  {
    title: "Dashboard",
    key: "dashboard",
    url: "/kitchen",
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
        url: "/kitchen/meal-plan-builder",
      },
      {
        title: "Weekly Menu Builder",
        description: "Description",
        key: "weekly-builder",
        url: "/kitchen/weekly-menu-builder",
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
        url: "/kitchen/daily-kitchen-view",
      },
      {
        title: "My Orders",
        description: "Description",
        key: "my-orders",
        url: "/kitchen/my-orders",
      },
    ],
  },
  {
    title: "Delivery",
    key: "delivery",
    icon: Truck,
    children: [
      {
        title: "Delivery Board",
        description: "Manage delivery tasks",
        key: "delivery-board",
        url: "/kitchen/delivery-board",
      },
      {
        title: "Route Optimizer",
        description: "Optimize routes with map",
        key: "route-optimizer",
        url: "/kitchen/route-optimizer",
      },
      {
        title: "Rider Tracking",
        description: "Live rider locations",
        key: "rider-tracking",
        url: "/kitchen/rider-tracking",
      },
    ],
  },
];

export const KITCHEN_SECONDARY_ITEMS = [
  {
    title: "Notifications",
    description: "Description",
    key: "notifications",
    url: "/kitchen/notifications",
    icon: Bell,
  },
  {
    title: "Settings",
    description: "Description",
    key: "settings",
    url: "/kitchen/settings",
    icon: Settings,
  },
];
