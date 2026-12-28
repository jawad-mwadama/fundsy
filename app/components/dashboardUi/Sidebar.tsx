import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="z-10 border-r border-zinc-700/40 bg-[rgb(17,17,19)] p-4">
      <nav>
        <Link href="/dashboard">Overview</Link>
      </nav>
    </aside>
  );
}
