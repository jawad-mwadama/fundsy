import Link from "next/link";

export default function Page() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-zinc-950 px-6 text-center font-sans antialiased">
      {/* 1. Ambient background lighting (gives the glass borders something to catch) */}
      <div className="pointer-events-none absolute -top-24 h-80 w-170 rounded-full bg-blue-500/15 blur-[120px]" />

      {/* Subtle dot grid texture */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#ffffff12_1px,transparent_1px)] bg-size-[24px_24px]" />

      <div className="relative z-10 flex max-w-3xl flex-col items-center">
        {/* 2. Pill badge with hairline border */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-300 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
          Welcome to Fundsy
        </div>

        {/* 3. Your Geist headline, refined with tighter leading */}
        <h1 className="bg-linear-to-b from-white via-white to-white/50 bg-clip-text text-5xl leading-[1.06] font-medium tracking-tighter text-transparent sm:text-7xl">
          Track, split, and grow your money effortlessly.
        </h1>

        {/* 4. Muted subheadline with narrow reading width */}
        <p className="mt-6 max-w-lg text-base leading-relaxed text-zinc-400 sm:text-lg">
          One clean workspace to manage budgets, monitor cash flow, and stay
          ahead of your financial goals.
        </p>

        {/* 5. High-contrast primary CTA + hairline secondary CTA */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/dashboard">
            <button className="rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-zinc-200">
              Get Started
            </button>
          </Link>
        </div>
      </div>
    </main>
  );
}
