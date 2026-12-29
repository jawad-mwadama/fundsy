export interface NavLink {
  id: number;
  title: string;
  path: string;
}

export const navLinks: NavLink[] = [
  { id: 1, title: "Dashboard", path: "/" },
  { id: 2, title: "Analytics", path: "/" },
  { id: 3, title: "Transaction", path: "/" },
  { id: 4, title: "Card", path: "/" },
  { id: 5, title: "History", path: "/" },
  { id: 6, title: "Notifications", path: "/" },
  { id: 7, title: "Settings", path: "/" },
];
