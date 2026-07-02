import { demoPlan } from "@/lib/constants";
import type { IntakePayload, RecoveryInsight, RecoveryPlan } from "@/types";

export function calculateInsight(payload: IntakePayload): RecoveryInsight {
  const recoveryScore = Math.max(
    12,
    Math.min(95, Math.round(100 - payload.severity * 4 - payload.stressLevel * 3 + payload.sleepHours * 3))
  );
  const wellnessScore = Math.max(
    10,
    Math.min(94, Math.round(100 - payload.stressLevel * 4 - payload.severity * 2 + payload.sleepHours * 4))
  );

  const motivationSignal =
    payload.summary.toLowerCase().includes("trying") || payload.goals.length > 20
      ? "strong"
      : payload.stressLevel >= 8
        ? "fragile"
        : "steady";

  const relapseRisk =
    payload.severity >= 8 || payload.relapseHistory.toLowerCase().includes("daily")
      ? "high"
      : payload.severity >= 5
        ? "moderate"
        : "low";

  const supportStyle =
    payload.stressLevel >= 8 || payload.mood.toLowerCase().includes("panic")
      ? "calming"
      : relapseRisk === "high"
        ? "protective"
        : "structured";

  const summary = `Current pattern suggests ${supportStyle} support with ${relapseRisk} relapse risk, a recovery score of ${recoveryScore}, and a wellness score of ${wellnessScore}.`;

  return {
    recoveryScore,
    wellnessScore,
    motivationSignal,
    relapseRisk,
    supportStyle,
    summary
  };
}

export function buildDeterministicPlan(payload: IntakePayload): RecoveryPlan {
  const primary = payload.categories[0] ?? "Custom Addiction/Problem";
  const tone = payload.stressLevel >= 8 ? "gentle" : "steady";
  const riskNote = payload.severity >= 8 ? "professional support check" : "support check";

  return {
    ...demoPlan,
    dailyRoutine: [
      `Start with a ${tone} morning reset before the strongest ${primary.toLowerCase()} trigger arrives.`,
      `Protect the most difficult trigger window: ${payload.triggers.join(", ")}.`,
      `Use a short grounding exercise before the first urge loop becomes automatic.`
    ],
    weeklyGoals: [
      `Reduce friction around ${primary.toLowerCase()} for 5 days this week.`,
      "Complete at least 4 emotional check-ins and 3 calm-body resets.",
      `Schedule one ${riskNote} if symptoms or relapse pressure remain high.`
    ],
    monthlyMilestones: [
      "Lower the intensity of the strongest trigger-response loop.",
      "Build a repeatable sleep and recovery rhythm.",
      "Replace one self-destructive routine with a stabilizing habit."
    ],
    motivationalInsights: [
      "You do not need to prove strength by suffering alone.",
      "The best recovery plan is the one your nervous system can actually repeat.",
      `Your current goal is not perfection. It is reducing the cost of ${primary.toLowerCase()} one honest day at a time.`
    ]
  };
}
