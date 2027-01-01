import DashboardPage from "@/components/dashboardUi/DashboardPage";
import { Suspense } from "react";

export default function Page() {
  return (
    <Suspense fallback>
      <DashboardPage />
    </Suspense>
  );
}
