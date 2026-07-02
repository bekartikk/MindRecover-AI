import { AppShell } from "@/components/app/app-shell";
import { NotificationsView } from "@/components/settings/notifications-view";

export default function NotificationsPage() {
  return (
    <AppShell
      title="Smart notifications"
      description="Manage check-ins, recovery reminders, streak nudges, support prompts, and crisis-aware notification behavior."
    >
      <NotificationsView />
    </AppShell>
  );
}
