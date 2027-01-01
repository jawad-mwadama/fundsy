"use client";

import { useState } from "react";
import { navLinks } from "../constants/NavLinks";
import { usePathname } from "next/navigation";
import { List, X } from "lucide-react";
import Link from "next/link";
import Logo from "../ui/logo";

export default function Sidebar() {
  const [nav, setNav] = useState(false);
  const pathname = usePathname();

  function handleNav() {
    setNav((curr) => !curr);
  }

  return (
    <aside className="sticky top-0 z-10 border-r-0 border-b border-zinc-700/40 bg-[rgb(17,17,19)] p-4 md:h-screen md:overflow-y-auto md:border-r md:border-b-0 md:p-6">
      <div className="flex items-center justify-between">
        <Logo />
        <button
          type="button"
          onClick={handleNav}
          className="md:hidden"
          aria-expanded={nav}
          aria-label={nav ? "Close navigation" : "Open navigation"}
        >
          {nav ? (
            <X className="block md:hidden" />
          ) : (
            <List className="block md:hidden" />
          )}
        </button>
      </div>

      <nav className={`${nav ? "flex" : "hidden"} flex-col gap-2 md:flex`}>
        <ul>
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.path;
            return (
              <li key={link.id}>
                <Link
                  href={link.path}
                  onClick={() => setNav(false)}
                  className={`flex items-center gap-3 rounded-lg px-4 py-4 ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "text-white hover:bg-blue-500/20"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{link.title}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
