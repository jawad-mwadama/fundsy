import Link from "next/link";
import Logo from "../ui/logo";

export default function Sidebar() {
  return (
    <aside className="z-10 border-r border-zinc-700/40 bg-[rgb(17,17,19)] p-6">
      <nav>
        <Logo />
        <Link href="/dashboard">Overview</Link>
      </nav>
    </aside>
  );
}
