import { AppShell } from "@/components/app/app-shell";
import { SettingsView } from "@/components/settings/settings-view";

export default function SettingsPage() {
  return (
    <AppShell
      title="Settings and privacy"
      description="Manage preferences, trust controls, dark mode, account safety, privacy options, and personal data actions."
    >
      <SettingsView />
    </AppShell>
  );
}
