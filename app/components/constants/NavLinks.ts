import {
  LayoutDashboard,
  BarChart3,
  ArrowLeftRight,
  CreditCard,
  History,
  Bell,
  Settings,
  type LucideIcon,
} from "lucide-react";

export interface NavLink {
  id: number;
  title: string;
  path: string;
  icon: LucideIcon;
}

export const navLinks: NavLink[] = [
  { id: 1, title: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { id: 2, title: "Analytics", path: "/dashboard/analytics", icon: BarChart3 },
  {
    id: 3,
    title: "Transaction",
    path: "/dashboard/transactions",
    icon: ArrowLeftRight,
  },
  { id: 4, title: "Card", path: "/dashboard/card", icon: CreditCard },
  { id: 5, title: "History", path: "/dashboard/history", icon: History },
  {
    id: 6,
    title: "Notifications",
    path: "/dashboard/notifications",
    icon: Bell,
  },
  { id: 7, title: "Settings", path: "/dashboard/settings", icon: Settings },
];
