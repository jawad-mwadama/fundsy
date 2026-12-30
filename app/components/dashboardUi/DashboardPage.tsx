import DashboardHeader from "./DashboardHeader";
import Card from "../ui/card";

export default function DashboardPage() {
  return (
    <main className="w-full">
      <div className="flex-col items-center space-y-5 space-x-5 md:flex md:space-y-0">
        <DashboardHeader />
        <Card />
        <Card />
        <Card />
      </div>
    </main>
  );
}
