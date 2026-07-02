import { AppShell } from "@/components/app/app-shell";
import { RecoveryPlanView } from "@/components/plan/recovery-plan-view";

export default function PlanPage() {
  return (
    <AppShell
      title="AI recovery plan"
      description="Your adaptive daily routine, milestones, relapse prevention strategy, wellness supports, and treatment urgency guidance."
    >
      <RecoveryPlanView />
    </AppShell>
  );
}
