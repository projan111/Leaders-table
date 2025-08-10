import LeadersTable from "@/components/LeadersTable/LeadersTable";
import { leaders } from "@/libs/data";

export default function LeadersPage() {
  return (
    <main className="p-6">
      <h1 className="text-xl font-bold mb-4">Leaderboard</h1>
      <LeadersTable data={leaders} />
    </main>
  );
}
