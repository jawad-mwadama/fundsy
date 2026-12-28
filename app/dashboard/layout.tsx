import Sidebar from "@/app/components/dashboardUi/Sidebar";
import DashboardHeader from "@/app/components/dashboardUi/DashboardHeader";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid-cols-[10 add0px_minmax(0,1fr)] grid min-h-screen md:grid-cols-[200px_minmax(0,1fr)]">
      <Sidebar />

      <div className="min-w-0 p-6">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#ffffff12_1px,transparent_2px)] bg-size-[24px_24px]" />

        <DashboardHeader />

        <main className="my-4">{children}</main>
      </div>
    </div>
  );
}
