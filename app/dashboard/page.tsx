import DashboardPage from "../components/dashboardUi/DashboardPage";
import Sidebar from "../components/dashboardUi/Sidebar";

export default function Page() {
  return (
    <main className="grid min-h-screen grid-cols-[200px_1fr] gap-4 overscroll-y-none">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#ffffff12_1px,transparent_1px)] bg-size-[24px_24px]" />
      <Sidebar />
      <section>
        <DashboardPage />
      </section>
    </main>
  );
}
