import { AppShell } from "@/components/app/app-shell";
import { DataControlsView } from "@/components/settings/data-controls-view";

export default function DataControlsPage() {
  return (
    <AppShell
      title="Data export and deletion"
      description="Export your recovery data, clear history, or permanently remove your account with privacy-first controls."
    >
      <DataControlsView />
    </AppShell>
  );
}
