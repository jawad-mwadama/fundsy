import DashboardHeader from "./DashboardHeader";
import Card from "../../components/ui/BalanceCard";

export default function DashboardPage() {
  return (
    <main className="w-full">
      <div className="flex-col items-center md:flex-row">
        <DashboardHeader />
        <div className="my-4 flex-col space-y-5 space-x-5 md:flex md:flex-row md:space-y-0">
          <Card />
          <Card />
          <Card />
        </div>
      </div>
    </main>
  );
}
