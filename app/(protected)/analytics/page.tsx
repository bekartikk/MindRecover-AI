import { AppShell } from "@/components/app/app-shell";
import { AnalyticsView } from "@/components/analytics/analytics-view";

export default function AnalyticsPage() {
  return (
    <AppShell
      title="Progress analytics"
      description="Understand mood trends, habit reduction, sleep consistency, and AI-detected correlations that can help you recover with less friction."
    >
      <AnalyticsView />
    </AppShell>
  );
}
