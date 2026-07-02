import { AppShell } from "@/components/app/app-shell";
import { OnboardingFlow } from "@/components/onboarding/onboarding-flow";

export default function OnboardingPage() {
  return (
    <AppShell
      title="Recovery onboarding"
      description="Choose what you want help with and move through a premium, adaptive intake designed to feel supportive instead of clinical."
    >
      <OnboardingFlow />
    </AppShell>
  );
}
