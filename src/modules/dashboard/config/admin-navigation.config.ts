import {
  Bell,
  Box,
  ClipboardList,
  Home,
  Settings,
  ShoppingCart,
  SquareMenu,
  Truck,
  UserCog,
  Users,
} from "lucide-react";
import type { UserRole } from "@/modules/user/types/user.types";

export const HEADER_CONFIG: Record<
  string,
  { title: string; description?: string }
> = {
  "/admin": {
    title: "Admin Dashboard",
    description: "Overview of today's MTG Meal Plan operations.",
  },
  "/admin/meal-plan-builder": {
    title: "Meal Plan Builder",
    description: "Create categories and manage calorie tiers and pricing.",
  },
  "/admin/weekly-menu-builder": {
    title: "Weekly Menu Builder",
    description: "Plan and manage the weekly menu for all meal plans.",
  },
  "/admin/weekly-menu-builder/create-menu": {
    title: "Create Weekly Menu",
    description: "Create new menu for this week.",
  },
  "/admin/sale-transactions": {
    title: "Sales Transactions",
    description: "View and manage sales records and payments.",
  },
  "/admin/daily-kitchen-view": {
    title: "Daily Kitchen View",
    description: "See the overall insights for the current day.",
  },
  "/admin/delivery-board": {
    title: "Delivery Board",
    description: "Manage delivery tasks and assign riders.",
  },
  "/admin/route-optimizer": {
    title: "Route Optimizer",
    description: "Optimize delivery routes with map visualization.",
  },
  "/admin/rider-tracking": {
    title: "Rider Tracking",
    description: "Real-time location tracking of online riders.",
  },
  "/admin/inventory/item-library": {
    title: "Item Library",
    description: "Create and Manage inventory items.",
  },
  "/admin/inventory/meal-library": {
    title: "Meal Library",
    description: "Create and Manage inventory meals",
  },
  "/admin/notifications": {
    title: "Notifications",
    description: "Manage notifications.",
  },
  "/admin/sales-report": {
    title: "Sales Report",
    description: "View reports.",
  },
  "/admin/customers": {
    title: "Customers",
    description: "Manage customer profiles and subscription information.",
  },
  "/admin/users": {
    title: "Users",
    description: "Manage user accounts and create one.",
  },
  "/admin/settings": {
    title: "Settings",
    description:
      "Configure your application settings, business information, and delivery areas.",
  },
  "/admin/my-orders": {
    title: "My Orders",
    description:
      "View delivered orders and manage subscription cancellation requests",
  },
  "/admin/my-orders/cancellations/:requestId": {
    title: "My Orders",
    description:
      "View delivered orders and manage subscription cancellation requests",
  },
  "/admin/inventory/purchase-requests": {
    title: "Purchase Request",
    description: "View All of the purchase request.",
  },
};

export const MAIN_ITEMS = [
  {
    title: "Dashboard",
    key: "dashboard",
    url: "/admin",
    icon: Home,
    roles: ["admin", "kitchen"] as UserRole[],
  },
  {
    title: "Menu & Plan",
    key: "meal",
    icon: SquareMenu,
    roles: ["admin", "kitchen"] as UserRole[],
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
        url: "/admin/weekly-menu-builder",
      },
    ],
  },
  {
    title: "Orders",
    key: "orders",
    icon: ClipboardList,
    roles: ["admin", "kitchen"] as UserRole[],
    children: [
      {
        title: "Daily Kitchen View",
        description: "Description",
        key: "daily-view",
        url: "/admin/daily-kitchen-view",
      },
      {
        title: "My Orders",
        description: "Description",
        key: "my-orders",
        url: "/admin/my-orders",
      },
    ],
  },
  {
    title: "Delivery",
    key: "delivery",
    icon: Truck,
    roles: ["admin", "kitchen"] as UserRole[],
    children: [
      {
        title: "Delivery Board",
        description: "Manage delivery tasks",
        key: "delivery-board",
        url: "/admin/delivery-board",
      },
      {
        title: "Route Optimizer",
        description: "Optimize routes with map",
        key: "route-optimizer",
        url: "/admin/route-optimizer",
      },
      {
        title: "Rider Tracking",
        description: "Live rider locations",
        key: "rider-tracking",
        url: "/admin/rider-tracking",
      },
    ],
  },
  {
    title: "Inventory",
    key: "inventory",
    icon: Box,
    roles: ["admin", "kitchen"] as UserRole[],
    children: [
      {
        title: "Items Library",
        description: "Description",
        key: "inventory-items",
        url: "/admin/inventory/item-library",
      },
      {
        title: "Meal Library",
        description: "Description",
        key: "inventory-meals",
        url: "/admin/inventory/meal-library",
      },
      {
        title: "Purchase Request",
        description: "Description",
        key: "purchase-request",
        url: "/admin/inventory/purchase-requests",
      },
    ],
  },
  {
    title: "Customers",
    description: "Description",
    key: "customer",
    url: "/admin/customers",
    icon: Users,
    roles: ["admin"] as UserRole[],
  },
  {
    title: "Users",
    description: "Description",
    key: "users",
    url: "/admin/users",
    icon: UserCog,
    roles: ["admin"] as UserRole[],
  },
  {
    title: "Sales",
    key: "sales",
    icon: ShoppingCart,
    roles: ["admin"] as UserRole[],
    children: [
      {
        title: "Sales Transactions",
        description: "Description",
        key: "sale-transactions",
        url: "/admin/sale-transactions",
      },
      {
        title: "Sales Report",
        description: "Description",
        key: "sales-reports",
        url: "/admin/sales-report",
      },
    ],
  },
];

export const SECONDARY_ITEMS = [
  {
    title: "Notifications",
    description: "Description",
    key: "notifications",
    url: "/admin/notifications",
    icon: Bell,
    roles: ["admin", "kitchen"] as UserRole[],
  },
  {
    title: "Settings",
    description: "Description",
    key: "settings",
    url: "/admin/settings",
    icon: Settings,
    roles: ["admin", "kitchen"] as UserRole[],
  },
];
