import { AppShell } from "@/components/app/app-shell";
import { BrainView } from "@/components/brain/brain-view";

export default function BrainPage() {
  return (
    <AppShell
      title="Project brain"
      description="A living memory of what the website does, which routes and APIs exist, and what changed over time."
    >
      <BrainView />
    </AppShell>
  );
}
