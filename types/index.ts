export type RecoveryCategory =
  | "Smoking Addiction"
  | "Alcohol Addiction"
  | "Drug Addiction"
  | "Porn Addiction"
  | "Gaming Addiction"
  | "Social Media Addiction"
  | "Mobile Addiction"
  | "Gambling Addiction"
  | "Shopping Addiction"
  | "Overeating"
  | "Sugar Addiction"
  | "Sleep Disorder"
  | "Procrastination"
  | "Toxic Habits"
  | "Anger Issues"
  | "Anxiety"
  | "Depression"
  | "Panic Attacks"
  | "Burnout"
  | "Overthinking"
  | "Trauma Recovery"
  | "Stress"
  | "Loneliness"
  | "Public Speaking"
  | "Coding"
  | "Fitness"
  | "Meditation"
  | "Reading"
  | "Communication Skills"
  | "Confidence Building"
  | "Time Management"
  | "Productivity"
  | "Study Routine"
  | "Work Routine"
  | "Learning Languages"
  | "Writing"
  | "Content Creation"
  | "Discipline"
  | "Custom Addiction/Problem";

export type RecoveryPlan = {
  dailyRoutine: string[];
  weeklyGoals: string[];
  monthlyMilestones: string[];
  longTermRoadmap: string[];
  sleepPlan: string[];
  dietSuggestions: string[];
  exerciseRecommendations: string[];
  meditationRoutines: string[];
  dopamineDetoxPlan: string[];
  triggerAvoidanceStrategy: string[];
  emergencyCopingMethods: string[];
  relapsePreventionPlan: string[];
  mentalHealthSuggestions: string[];
  habitReplacementStrategies: string[];
  focusPlans: string[];
  motivationalInsights: string[];
  therapyUrgency: {
    level: "low" | "moderate" | "high" | "urgent";
    reason: string;
  };
};

export type DashboardStat = {
  label: string;
  value: string;
  change: string;
};

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
  moodHint?: "calm" | "supportive" | "alert";
};

export type OnboardingAnswer = {
  id: string;
  label: string;
  value: string | number | string[];
};

export type IntakePayload = {
  categories: RecoveryCategory[];
  summary: string;
  severity: number;
  sleepHours: number;
  stressLevel: number;
  relapseHistory: string;
  goals: string;
  mood: string;
  triggers: string[];
  answers?: OnboardingAnswer[];
};

export type RecoveryInsight = {
  recoveryScore: number;
  wellnessScore: number;
  motivationSignal: "fragile" | "steady" | "strong";
  relapseRisk: "low" | "moderate" | "high";
  supportStyle: "calming" | "structured" | "protective";
  summary: string;
};

export type GeneratedPlanResponse = {
  plan: RecoveryPlan;
  insight: RecoveryInsight;
  source: string;
  raw?: string;
};
