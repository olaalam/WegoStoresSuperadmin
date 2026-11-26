import { LayoutDashboard, Package, Users, ShoppingBag } from "lucide-react";

export const adminNavItems = [
  {
    title: "Dashboard",
    url: "/",
    icon: LayoutDashboard,
  },
  {
    title: "Packages",
    url: "/packages",
    icon: Package,
  },
  {
    title: "Users",
    url: "/users",
    icon: Users,
  },
  {
    title: "Order List",
    url: "/orders",
    icon: ShoppingBag,
  },
];
