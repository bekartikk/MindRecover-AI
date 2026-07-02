import {
  Activity,
  BellRing,
  BrainCircuit,
  LockKeyhole,
  MessageSquareHeart,
  Waves
} from "lucide-react";

import { Card } from "@/components/ui/card";

const features = [
  {
    title: "Adaptive recovery intelligence",
    description:
      "The AI rebuilds routines after relapse, panic spikes, low energy days, or stress-heavy weeks.",
    icon: BrainCircuit
  },
  {
    title: "Privacy-first architecture",
    description:
      "Anonymous mode, export/delete controls, trust messaging, and secure data design keep users feeling safe.",
    icon: LockKeyhole
  },
  {
    title: "Mood, cravings, and sleep analytics",
    description:
      "See how behavior shifts over time through wellness scores, trends, streaks, and guided insights.",
    icon: Activity
  },
  {
    title: "AI chat coach",
    description:
      "Supportive real-time coaching for cravings, anxiety attacks, stress spirals, and difficult routines.",
    icon: MessageSquareHeart
  },
  {
    title: "Emergency support system",
    description:
      "Escalates to crisis resources, support prompts, and treatment urgency messaging when risk is detected.",
    icon: Waves
  },
  {
    title: "Smart reminders and nudges",
    description:
      "Context-aware check-ins, sleep prompts, relapse prevention reminders, and gentle motivation cues.",
    icon: BellRing
  }
];

export function FeatureGrid() {
  return (
    <section id="features" className="py-20">
      <div className="section-shell">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-[0.2em] text-cyan-100">Platform features</p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-white sm:text-5xl">
            Built like a premium AI wellness product, not a cold tracker.
          </h2>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card key={feature.title} className="rounded-[28px] p-6">
                <div className="mb-5 inline-flex rounded-2xl border border-cyan-300/20 bg-cyan-300/10 p-3">
                  <Icon className="h-5 w-5 text-cyan-200" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-white">{feature.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-300">{feature.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
