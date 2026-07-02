import { Card } from "@/components/ui/card";
import { demoPlan } from "@/lib/constants";

const sections = [
  ["Daily recovery routine", demoPlan.dailyRoutine],
  ["Weekly goals", demoPlan.weeklyGoals],
  ["Monthly milestones", demoPlan.monthlyMilestones],
  ["Long-term roadmap", demoPlan.longTermRoadmap],
  ["Sleep improvement plan", demoPlan.sleepPlan],
  ["Diet suggestions", demoPlan.dietSuggestions],
  ["Exercise recommendations", demoPlan.exerciseRecommendations],
  ["Meditation and breathing", demoPlan.meditationRoutines],
  ["Dopamine detox plan", demoPlan.dopamineDetoxPlan],
  ["Trigger avoidance strategy", demoPlan.triggerAvoidanceStrategy],
  ["Emergency coping methods", demoPlan.emergencyCopingMethods],
  ["Relapse prevention plan", demoPlan.relapsePreventionPlan],
  ["Mental health improvement suggestions", demoPlan.mentalHealthSuggestions],
  ["Habit replacement strategies", demoPlan.habitReplacementStrategies],
  ["Focus and productivity plan", demoPlan.focusPlans],
  ["Motivational insights", demoPlan.motivationalInsights]
] as const;

export function RecoveryPlanView() {
  return (
    <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
      <div className="grid gap-6">
        {sections.map(([title, items]) => (
          <Card key={title} className="rounded-[30px] p-6">
            <h2 className="font-display text-2xl font-semibold text-white">{title}</h2>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-300">
              {items.map((item) => (
                <li key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  {item}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
      <div className="space-y-6">
        <Card className="rounded-[30px] p-6">
          <p className="text-sm uppercase tracking-[0.2em] text-cyan-100">Therapy urgency</p>
          <h2 className="mt-2 font-display text-3xl font-semibold capitalize text-white">
            {demoPlan.therapyUrgency.level}
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-300">{demoPlan.therapyUrgency.reason}</p>
        </Card>
        <Card className="rounded-[30px] p-6">
          <p className="text-sm uppercase tracking-[0.2em] text-cyan-100">Adaptive engine</p>
          <p className="mt-4 text-sm leading-7 text-slate-300">
            When someone logs a relapse, panic episode, failure, or intense cravings, the app should regenerate the next daily and weekly structure with less pressure and more support.
          </p>
        </Card>
      </div>
    </div>
  );
}
