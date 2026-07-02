import { AppShell } from "@/components/app/app-shell";
import { DashboardWidgets } from "@/components/app/dashboard-widgets";

export default function DashboardPage() {
  return (
    <AppShell
      title="Recovery dashboard"
      description="Track streaks, mood, cravings, sleep, wellness scores, and adaptive AI insights in one calming command center."
    >
      <DashboardWidgets />
    </AppShell>
  );
}
