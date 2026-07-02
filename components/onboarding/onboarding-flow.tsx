"use client";

import { AnimatePresence, motion } from "framer-motion";
import * as Icons from "lucide-react";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { pushToast } from "@/components/ui/toaster";
import { Textarea } from "@/components/ui/textarea";
import { VoiceInputButton } from "@/components/ui/voice-input-button";
import { onboardingQuestionBank, recoveryCategories } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { OnboardingAnswer, RecoveryCategory } from "@/types";

type Step = 1 | 2 | 3;

const moodChoices = [
  { label: "Hopeful", value: "hopeful" },
  { label: "Overwhelmed", value: "overwhelmed" },
  { label: "Exhausted", value: "exhausted" },
  { label: "Numb", value: "numb" },
  { label: "Anxious", value: "anxious" },
  { label: "Motivated", value: "motivated" }
];

const timelineChoices = ["Morning", "Midday", "Afternoon", "Evening", "Late night"];

export function OnboardingFlow() {
  const [step, setStep] = useState<Step>(1);
  const [selected, setSelected] = useState<RecoveryCategory[]>([
    "Smoking Addiction",
    "Anxiety",
    "Stress"
  ]);
  const [answers, setAnswers] = useState<Record<string, string | number | string[]>>({
    mood: "overwhelmed",
    summary:
      "I am trying to recover but I keep losing my rhythm when stress and low energy pile up."
  });
  const [submitting, setSubmitting] = useState(false);
  const [generated, setGenerated] = useState<null | {
    insight?: { recoveryScore: number; wellnessScore: number; summary: string };
  }>(null);

  const progress = useMemo(() => (step / 3) * 100, [step]);
  const activeQuestions = useMemo(() => {
    const first = selected[0];
    const second = selected[1];
    return [
      ...(onboardingQuestionBank[first] ?? onboardingQuestionBank["Stress"]),
      ...(second ? onboardingQuestionBank[second] ?? [] : [])
    ].slice(0, 6);
  }, [selected]);

  function toggleCategory(category: RecoveryCategory) {
    setSelected((current) =>
      current.includes(category)
        ? current.filter((item) => item !== category)
        : [...current, category].slice(0, 4)
    );
  }

  function setAnswer(key: string, value: string | number | string[]) {
    setAnswers((current) => ({
      ...current,
      [key]: value
    }));
  }

  function toggleArrayAnswer(key: string, value: string) {
    const current = Array.isArray(answers[key]) ? (answers[key] as string[]) : [];
    setAnswer(
      key,
      current.includes(value) ? current.filter((item) => item !== value) : [...current, value]
    );
  }

  async function handleGenerate() {
    setSubmitting(true);

    const payload = {
      categories: selected,
      summary: String(answers.summary ?? ""),
      severity: Number(answers["overall-severity"] ?? 7),
      sleepHours: Number(answers["sleep-hours"] ?? 5.5),
      stressLevel: Number(answers["stress-load"] ?? 8),
      relapseHistory: String(answers["relapse-history"] ?? "Several attempts with difficulty during stress."),
      goals: String(answers["recovery-goals"] ?? "Feel calmer, reduce urges, and stick to a humane routine."),
      mood: String(answers.mood ?? "overwhelmed"),
      triggers: Array.isArray(answers["trigger-zones"])
        ? (answers["trigger-zones"] as string[])
        : ["Stress", "Night time"],
      answers: activeQuestions.map(
        (question): OnboardingAnswer => ({
          id: question.id,
          label: question.label,
          value:
            answers[question.id] ??
            (question.type === "slider" ? 6 : question.type === "chips" ? [] : "")
        })
      )
    };

    try {
      const response = await fetch("/api/ai/generate-plan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const data = (await response.json()) as {
        insight?: { recoveryScore: number; wellnessScore: number; summary: string };
        error?: string;
      };

      if (!response.ok) {
        throw new Error(data.error || "Plan generation failed");
      }

      setGenerated({ insight: data.insight });
      setStep(3);
    } catch (error) {
      pushToast({
        title: "Could not generate plan",
        description: error instanceof Error ? error.message : "Try again in a moment."
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-100">AI-guided onboarding</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-white">
              A more human intake than a normal mental health form
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-300">
              The flow adapts to your selected categories and uses your answers to personalize difficulty, safety level, and recovery tone.
            </p>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-cyan-100">
            Step {step} of 3
          </div>
        </div>
        <div className="mt-6 h-3 overflow-hidden rounded-lg bg-white/8">
          <motion.div
            className="h-full rounded-lg bg-gradient-to-r from-cyan-300 via-sky-300 to-mint-300"
            animate={{ width: `${progress}%` }}
          />
        </div>
      </Card>

      <AnimatePresence mode="wait">
        {step === 1 ? (
          <motion.div
            key="select"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            className="space-y-6"
          >
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {recoveryCategories.map((category, index) => {
                const Icon = (Icons as Record<string, React.ComponentType<{ className?: string }>>)[
                  category.icon
                ] ?? Icons.Star;
                const active = selected.includes(category.title);

                return (
                  <motion.button
                    key={category.title}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.015 }}
                    onClick={() => toggleCategory(category.title)}
                    className={cn(
                      "group relative overflow-hidden rounded-lg border p-6 text-left transition-all duration-300",
                      active
                        ? `border-cyan-300/40 bg-gradient-to-br ${category.gradient} shadow-glass`
                        : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/8"
                    )}
                  >
                    <div className="absolute inset-0 opacity-0 transition group-hover:opacity-100 bg-gradient-to-br from-white/10 to-transparent" />
                    <div className="relative">
                      <div className="mb-4 inline-flex rounded-lg border border-white/10 bg-white/10 p-3">
                        <Icon className="h-5 w-5 text-cyan-100" />
                      </div>
                      <h3 className="font-display text-2xl font-semibold text-white">{category.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-slate-300">{category.description}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {category.focus.map((item) => (
                          <span
                            key={item}
                            className={`rounded-lg border border-white/10 bg-white/10 px-3 py-1 text-xs ${category.accent}`}
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            <Card className="p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-white">Selected focus areas</h3>
                  <p className="mt-2 text-sm text-slate-300">
                    Choose up to four areas so the plan can understand overlapping patterns.
                  </p>
                </div>
                <Button size="lg" onClick={() => setStep(2)} disabled={selected.length === 0}>
                  Continue to adaptive intake
                </Button>
              </div>
            </Card>
          </motion.div>
        ) : null}

        {step === 2 ? (
          <motion.div
            key="intake"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            className="grid gap-6 xl:grid-cols-[1.12fr_0.88fr]"
          >
            <Card className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-cyan-100">Conversational intake</p>
                  <h3 className="mt-2 font-display text-3xl font-semibold text-white">
                    Questions generated from your selected patterns
                  </h3>
                </div>
                <VoiceInputButton onTranscript={(value) => setAnswer("summary", value)} />
              </div>

              <div className="mt-6 space-y-5">
                <div className="space-y-3">
                  <p className="font-medium text-white">How would you describe what is happening lately?</p>
                  <Textarea
                    placeholder="Write honestly. This should feel like talking to a supportive AI therapist, not filling in a boring form."
                    value={String(answers.summary ?? "")}
                    onChange={(event) => setAnswer("summary", event.target.value)}
                  />
                </div>

                <div className="space-y-3">
                  <p className="font-medium text-white">What emotional state feels closest right now?</p>
                  <div className="grid gap-3 md:grid-cols-3">
                    {moodChoices.map((choice) => (
                      <button
                        key={choice.value}
                        onClick={() => setAnswer("mood", choice.value)}
                        className={cn(
                          "rounded-lg border px-4 py-3 text-left text-sm transition",
                          answers.mood === choice.value
                            ? "border-cyan-300/40 bg-cyan-300/10 text-white"
                            : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/8"
                        )}
                      >
                        {choice.label}
                      </button>
                    ))}
                  </div>
                </div>

                {activeQuestions.map((question) => (
                  <div key={question.id} className="space-y-3 rounded-lg border border-white/10 bg-white/5 p-4">
                    <div>
                      <p className="font-medium text-white">{question.label}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-400">{question.helper}</p>
                    </div>

                    {question.type === "slider" ? (
                      <div className="space-y-2">
                        <input
                          type="range"
                          min={question.min ?? 1}
                          max={question.max ?? 10}
                          value={Number(answers[question.id] ?? 6)}
                          onChange={(event) => setAnswer(question.id, Number(event.target.value))}
                          className="w-full accent-cyan-300"
                        />
                        <div className="text-sm text-cyan-100">
                          {Number(answers[question.id] ?? 6)} / {question.max ?? 10}
                        </div>
                      </div>
                    ) : null}

                    {question.type === "text" ? (
                      <Textarea
                        placeholder="Write whatever feels true here."
                        value={String(answers[question.id] ?? "")}
                        onChange={(event) => setAnswer(question.id, event.target.value)}
                      />
                    ) : null}

                    {question.type === "chips" ? (
                      <div className="flex flex-wrap gap-2">
                        {question.options?.map((option) => {
                          const active = Array.isArray(answers[question.id]) &&
                            (answers[question.id] as string[]).includes(option);
                          return (
                            <button
                              key={option}
                              onClick={() => toggleArrayAnswer(question.id, option)}
                              className={cn(
                              "rounded-lg border px-4 py-2 text-sm transition",
                                active
                                  ? "border-cyan-300/40 bg-cyan-300/10 text-white"
                                  : "border-white/10 bg-white/5 text-slate-300"
                              )}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>
                    ) : null}

                    {question.type === "timeline" ? (
                      <div className="grid gap-2 md:grid-cols-5">
                        {timelineChoices.map((option) => (
                          <button
                            key={option}
                            onClick={() => setAnswer(question.id, option)}
                            className={cn(
                              "rounded-lg border px-3 py-3 text-sm transition",
                              answers[question.id] === option
                                ? "border-cyan-300/40 bg-cyan-300/10 text-white"
                                : "border-white/10 bg-white/5 text-slate-300"
                            )}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-cyan-100">System signals</p>
              <div className="mt-4 grid gap-4">
                <div className="rounded-lg border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-slate-400">Overall severity</p>
                  <input
                    type="range"
                    min={1}
                    max={10}
                    value={Number(answers["overall-severity"] ?? 7)}
                    onChange={(event) => setAnswer("overall-severity", Number(event.target.value))}
                    className="mt-3 w-full accent-cyan-300"
                  />
                  <p className="mt-2 text-sm text-cyan-100">{Number(answers["overall-severity"] ?? 7)} / 10</p>
                </div>
                <Input
                  placeholder="How many hours do you usually sleep?"
                  value={String(answers["sleep-hours"] ?? "5.5")}
                  onChange={(event) => setAnswer("sleep-hours", Number(event.target.value))}
                />
                <Input
                  placeholder="What does relapse history look like?"
                  value={String(answers["relapse-history"] ?? "")}
                  onChange={(event) => setAnswer("relapse-history", event.target.value)}
                />
                <Input
                  placeholder="What recovery outcome would feel meaningful next month?"
                  value={String(answers["recovery-goals"] ?? "")}
                  onChange={(event) => setAnswer("recovery-goals", event.target.value)}
                />
                <div className="rounded-lg border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-slate-400">Trigger zones</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {["Stress", "Loneliness", "Night time", "Boredom", "Social pressure", "Pain"].map((item) => (
                      <button
                        key={item}
                        onClick={() => toggleArrayAnswer("trigger-zones", item)}
                        className={cn(
                          "rounded-lg border px-4 py-2 text-sm transition",
                          Array.isArray(answers["trigger-zones"]) &&
                            (answers["trigger-zones"] as string[]).includes(item)
                            ? "border-cyan-300/40 bg-cyan-300/10 text-white"
                            : "border-white/10 bg-white/5 text-slate-300"
                        )}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mt-2 flex gap-3">
                  <Button variant="secondary" onClick={() => setStep(1)}>
                    Back
                  </Button>
                  <Button onClick={handleGenerate} disabled={submitting}>
                    {submitting ? "Generating..." : "Generate AI recovery system"}
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        ) : null}

        {step === 3 ? (
          <motion.div
            key="complete"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]"
          >
            <Card className="p-8">
              <p className="text-sm uppercase tracking-[0.2em] text-cyan-100">AI intake complete</p>
              <h3 className="mt-2 font-display text-3xl font-semibold text-white">
                Your recovery system is ready for plan generation and adaptive updates
              </h3>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300">
                The intake now knows your category mix, your hardest emotional windows, severity, sleep pressure, and trigger structure. In a live product, this would immediately persist to Firestore and generate your full dashboard, routines, and chat context.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button variant="secondary" onClick={() => setStep(2)}>
                  Refine intake
                </Button>
                <Button onClick={() => pushToast({ title: "Onboarding complete", description: "Connect this handoff to dashboard navigation and Firestore persistence." })}>
                  Continue to dashboard
                </Button>
              </div>
            </Card>
            <Card className="p-8">
              <p className="text-sm uppercase tracking-[0.2em] text-cyan-100">AI insight snapshot</p>
              <div className="mt-4 grid gap-4">
                <div className="rounded-lg border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-slate-400">Recovery score</p>
                  <p className="mt-2 font-display text-4xl font-semibold text-white">
                    {generated?.insight?.recoveryScore ?? 78}
                  </p>
                </div>
                <div className="rounded-lg border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-slate-400">Wellness score</p>
                  <p className="mt-2 font-display text-4xl font-semibold text-white">
                    {generated?.insight?.wellnessScore ?? 71}
                  </p>
                </div>
                <div className="rounded-lg border border-white/10 bg-white/5 p-4 text-sm leading-7 text-slate-300">
                  {generated?.insight?.summary ??
                    "The system sees overlapping stress, habit, and emotional regulation needs. It should respond with a calmer, structured recovery plan rather than a punishing one."}
                </div>
              </div>
            </Card>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
