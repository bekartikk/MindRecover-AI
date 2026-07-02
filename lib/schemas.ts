import { z } from "zod";

export const categorySchema = z.string().min(2);

export const onboardingAnswerSchema = z.object({
  id: z.string().min(2),
  label: z.string().min(2),
  value: z.union([z.string().min(1), z.number(), z.array(z.string())])
});

export const intakeSchema = z.object({
  categories: z.array(categorySchema).min(1),
  summary: z.string().min(10),
  severity: z.number().min(1).max(10),
  sleepHours: z.number().min(0).max(24),
  stressLevel: z.number().min(1).max(10),
  relapseHistory: z.string().min(3),
  goals: z.string().min(3),
  mood: z.string().min(2),
  triggers: z.array(z.string()).min(1),
  answers: z.array(onboardingAnswerSchema).optional()
});

export const chatSchema = z.object({
  message: z.string().min(2),
  categories: z.array(z.string()).optional(),
  contextSummary: z.string().optional(),
  stream: z.boolean().optional(),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().min(1)
      })
    )
    .optional()
});

export const adaptPlanSchema = z.object({
  eventType: z.enum(["relapse", "panic", "anxiety_spike", "missed_routine", "craving"]),
  note: z.string().min(2),
  currentPlanSummary: z.string().min(10),
  recentStressLevel: z.number().min(1).max(10).optional(),
  currentMotivation: z.number().min(1).max(10).optional()
});
