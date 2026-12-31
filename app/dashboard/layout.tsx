import Sidebar from "@/app/Components/dashboardUi/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen grid-cols-1 grid-rows-[auto_1fr] md:grid-cols-[200px_minmax(0,1fr)] md:grid-rows-1">
      <Sidebar />

      <div className="min-w-0 p-6">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#ffffff12_1px,transparent_2px)] bg-size-[24px_24px]" />

        <main className="my-4">{children}</main>
      </div>
    </div>
  );
}
