import Link from "next/link";
import Logo from "../ui/logo";
import { navLinks } from "../constants/NavLinks";

export default function Sidebar() {
  return (
    <aside className="z-10 border-r border-zinc-700/40 bg-[rgb(17,17,19)] p-6">
      <nav>
        <Logo />
        <ul>
          {navLinks.map((link) => (
            <li className="mt-6" key={link.id}>
              <a href={link.path}>{link.title}</a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
