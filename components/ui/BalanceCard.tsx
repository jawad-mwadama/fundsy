export default function Card() {
  return (
    <div className="w-full rounded-xl border border-zinc-800">
      <div className="p-4">
        <h3 className="text-lg font-medium">My Balance</h3>
        <p className="mb-2 text-xs text-zinc-400"> Total Balance</p>
        <span className="text-4xl font-semibold">$500</span>
      </div>
    </div>
  );
}
