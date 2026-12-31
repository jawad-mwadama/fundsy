"use client";

import Link from "next/link";
import Logo from "../ui/logo";
import { navLinks } from "../constants/NavLinks";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="z-10 border-r border-zinc-700/40 bg-[rgb(17,17,19)] p-4 md:p-6">
      <Logo />
      <nav className="hidden gap-2 md:flex md:flex-col">
        <ul>
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.path;
            return (
              <Link
                href={link.path}
                key={link.id}
                className={`flex items-center gap-3 rounded-lg px-4 py-4 ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-white hover:bg-blue-500/20"
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{link.title}</span>
              </Link>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
