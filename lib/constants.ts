import type { DashboardStat, RecoveryCategory, RecoveryPlan } from "@/types";

export const appName = "MindRecover AI";

export const appTagline =
  "Emotionally intelligent AI recovery and mental wellness support for addictions, stress, anxiety, burnout, and self-destructive routines.";

export const recoveryCategories: Array<{
  title: RecoveryCategory;
  description: string;
  icon: string;
  gradient: string;
  accent: string;
  focus: string[];
}> = [
  {
    title: "Smoking Addiction",
    description: "Nicotine cravings, smoking reduction, quit plans, and relapse management.",
    icon: "Sparkles",
    gradient: "from-orange-400/30 via-rose-400/25 to-amber-300/20",
    accent: "text-orange-100",
    focus: ["cravings", "withdrawal cues", "stress-smoking loops"]
  },
  {
    title: "Alcohol Addiction",
    description: "Adaptive sobriety support with safety cues, relapse prevention, and structure.",
    icon: "Shield",
    gradient: "from-amber-300/30 via-red-400/25 to-rose-400/20",
    accent: "text-amber-100",
    focus: ["withdrawal risk", "social triggers", "nighttime urges"]
  },
  {
    title: "Drug Addiction",
    description: "High-sensitivity support for substance risk, triggers, care escalation, and recovery pacing.",
    icon: "Siren",
    gradient: "from-red-400/30 via-fuchsia-500/20 to-orange-400/20",
    accent: "text-rose-100",
    focus: ["danger signals", "crisis support", "urge interruption"]
  },
  {
    title: "Porn Addiction",
    description: "Compulsive behavior support, urge interruption, shame reduction, and identity rebuilding.",
    icon: "EyeOff",
    gradient: "from-violet-400/30 via-sky-400/20 to-fuchsia-300/20",
    accent: "text-violet-100",
    focus: ["shame cycles", "isolation", "high-risk device time"]
  },
  {
    title: "Gaming Addiction",
    description: "Reduce binge sessions, rebuild sleep, and create healthier reward systems.",
    icon: "Gamepad2",
    gradient: "from-blue-400/30 via-cyan-400/20 to-indigo-400/20",
    accent: "text-sky-100",
    focus: ["late-night play", "dopamine dependence", "routine collapse"]
  },
  {
    title: "Social Media Addiction",
    description: "Doomscroll recovery, notification boundaries, attention repair, and digital calm.",
    icon: "Smartphone",
    gradient: "from-cyan-400/30 via-emerald-400/20 to-sky-400/20",
    accent: "text-cyan-100",
    focus: ["scroll loops", "comparison stress", "sleep damage"]
  },
  {
    title: "Mobile Addiction",
    description: "Phone dependence reduction with behavior-aware routines and attention rescue.",
    icon: "Phone",
    gradient: "from-sky-400/30 via-indigo-400/20 to-cyan-400/20",
    accent: "text-blue-100",
    focus: ["constant checking", "notification triggers", "mental fatigue"]
  },
  {
    title: "Gambling Addiction",
    description: "Money-safety tools, urge delay coaching, and accountability recovery systems.",
    icon: "BadgeDollarSign",
    gradient: "from-yellow-300/30 via-orange-400/20 to-red-300/20",
    accent: "text-yellow-100",
    focus: ["impulse control", "money access", "high-risk timing"]
  },
  {
    title: "Shopping Addiction",
    description: "Impulse control, money triggers, emotional spending recovery, and shame-free awareness.",
    icon: "ShoppingBag",
    gradient: "from-pink-400/30 via-rose-400/20 to-orange-300/20",
    accent: "text-pink-100",
    focus: ["stress spending", "dopamine seeking", "financial regret"]
  },
  {
    title: "Overeating",
    description: "Behavior-aware meal rhythm, emotional eating triggers, and body-kind recovery planning.",
    icon: "Apple",
    gradient: "from-green-300/30 via-lime-400/20 to-emerald-300/20",
    accent: "text-green-100",
    focus: ["hunger crashes", "comfort eating", "shame rebound"]
  },
  {
    title: "Sugar Addiction",
    description: "Craving reduction with food timing, sleep repair, and stress regulation.",
    icon: "CandyOff",
    gradient: "from-pink-300/30 via-orange-300/20 to-yellow-300/20",
    accent: "text-amber-100",
    focus: ["energy swings", "late-night sugar", "stress cravings"]
  },
  {
    title: "Sleep Disorder",
    description: "Rest recovery plans, evening decompression, and circadian repair guidance.",
    icon: "MoonStar",
    gradient: "from-indigo-400/30 via-sky-400/20 to-violet-300/20",
    accent: "text-indigo-100",
    focus: ["sleep latency", "night anxiety", "irregular rhythm"]
  },
  {
    title: "Procrastination",
    description: "Action activation, motivation rescue, and focus scaffolding that respects stress.",
    icon: "TimerReset",
    gradient: "from-cyan-300/30 via-blue-500/20 to-sky-300/20",
    accent: "text-cyan-100",
    focus: ["avoidance", "task paralysis", "motivation crashes"]
  },
  {
    title: "Toxic Habits",
    description: "Pattern interruption, identity reframing, and healthier behavior replacements.",
    icon: "RefreshCcw",
    gradient: "from-slate-400/30 via-cyan-400/20 to-teal-300/20",
    accent: "text-slate-100",
    focus: ["repeating loops", "self-sabotage", "friction design"]
  },
  {
    title: "Anger Issues",
    description: "De-escalation, body regulation, and response planning before rupture.",
    icon: "Flame",
    gradient: "from-red-300/30 via-amber-300/20 to-orange-300/20",
    accent: "text-red-100",
    focus: ["body cues", "explosive patterns", "repair after conflict"]
  },
  {
    title: "Anxiety",
    description: "Breathing, grounding, nervous system regulation, and adaptive reassurance.",
    icon: "BrainCircuit",
    gradient: "from-sky-300/30 via-violet-400/20 to-cyan-300/20",
    accent: "text-sky-100",
    focus: ["spirals", "body symptoms", "over-control"]
  },
  {
    title: "Depression",
    description: "Gentle activation, emotional support, and humane routine recovery.",
    icon: "CloudMoon",
    gradient: "from-slate-400/30 via-blue-400/20 to-indigo-300/20",
    accent: "text-slate-100",
    focus: ["low energy", "hopelessness", "withdrawal from life"]
  },
  {
    title: "Panic Attacks",
    description: "Crisis-ready grounding, safety steps, and post-episode recovery plans.",
    icon: "HeartPulse",
    gradient: "from-rose-400/30 via-red-400/20 to-fuchsia-300/20",
    accent: "text-rose-100",
    focus: ["fear loops", "body alarms", "aftershock exhaustion"]
  },
  {
    title: "Burnout",
    description: "Energy recovery, workload reset, and sustainable stress regulation.",
    icon: "BatteryLow",
    gradient: "from-orange-300/30 via-yellow-200/20 to-amber-300/20",
    accent: "text-amber-100",
    focus: ["overload", "energy debt", "numbness"]
  },
  {
    title: "Overthinking",
    description: "Thought spirals, mental noise reduction, and calming decision structure.",
    icon: "Orbit",
    gradient: "from-teal-300/30 via-sky-300/20 to-cyan-200/20",
    accent: "text-teal-100",
    focus: ["spirals", "decision fatigue", "restlessness"]
  },
  {
    title: "Trauma Recovery",
    description: "Trauma-informed routines, safety-first pacing, and grounding support.",
    icon: "ShieldPlus",
    gradient: "from-violet-300/30 via-fuchsia-400/20 to-indigo-300/20",
    accent: "text-violet-100",
    focus: ["safety", "triggers", "nervous system pacing"]
  },
  {
    title: "Stress",
    description: "Nervous system regulation, workload boundaries, and sustainable routines.",
    icon: "Activity",
    gradient: "from-cyan-300/30 via-emerald-300/20 to-teal-300/20",
    accent: "text-cyan-100",
    focus: ["pressure", "overload", "recovery deficit"]
  },
  {
    title: "Loneliness",
    description: "Connection rituals, supportive prompts, and gentle social re-entry planning.",
    icon: "Users",
    gradient: "from-blue-300/30 via-indigo-300/20 to-sky-300/20",
    accent: "text-blue-100",
    focus: ["isolation", "shame", "connection rebuilding"]
  },
  {
    title: "Custom Addiction/Problem",
    description: "Tell MindRecover AI what you are facing and receive a custom support flow.",
    icon: "PencilRuler",
    gradient: "from-cyan-300/30 via-fuchsia-300/20 to-violet-300/20",
    accent: "text-cyan-100",
    focus: ["custom context", "adaptive logic", "personalized questions"]
  },
  {
    title: "Public Speaking",
    description: "Build speaking confidence, reduce performance anxiety, and rehearse delivery with AI feedback.",
    icon: "MicVocal",
    gradient: "from-sky-400/30 via-cyan-300/20 to-indigo-300/20",
    accent: "text-sky-100",
    focus: ["stage nerves", "practice reps", "message clarity"]
  },
  {
    title: "Coding",
    description: "Create a steady coding routine, learn faster, and keep momentum with guided practice blocks.",
    icon: "FileCode2",
    gradient: "from-indigo-400/30 via-cyan-400/20 to-blue-300/20",
    accent: "text-cyan-100",
    focus: ["deep work", "practice loops", "portfolio growth"]
  },
  {
    title: "Fitness",
    description: "Build movement consistency, gym habits, and sustainable energy-focused training routines.",
    icon: "Dumbbell",
    gradient: "from-emerald-400/30 via-lime-300/20 to-cyan-300/20",
    accent: "text-emerald-100",
    focus: ["workout streaks", "recovery", "energy"]
  },
  {
    title: "Meditation",
    description: "Create a calm daily practice with mindfulness, breathing, and attention training.",
    icon: "Brain",
    gradient: "from-violet-400/30 via-fuchsia-300/20 to-sky-300/20",
    accent: "text-violet-100",
    focus: ["presence", "breathwork", "self-regulation"]
  },
  {
    title: "Reading",
    description: "Develop a reading habit with small daily targets and low-friction focus sessions.",
    icon: "BookOpen",
    gradient: "from-amber-300/30 via-orange-300/20 to-yellow-200/20",
    accent: "text-amber-100",
    focus: ["daily pages", "attention", "learning rhythm"]
  },
  {
    title: "Communication Skills",
    description: "Practice clearer conversations, boundaries, listening, and social confidence.",
    icon: "MessageSquareText",
    gradient: "from-cyan-400/30 via-blue-300/20 to-teal-300/20",
    accent: "text-cyan-100",
    focus: ["clarity", "active listening", "boundaries"]
  },
  {
    title: "Confidence Building",
    description: "Reinforce self-trust, reduce avoidance, and build a more resilient identity.",
    icon: "ShieldPlus",
    gradient: "from-fuchsia-400/30 via-rose-300/20 to-violet-300/20",
    accent: "text-fuchsia-100",
    focus: ["self-trust", "small wins", "identity"]
  },
  {
    title: "Time Management",
    description: "Create structure, planning rituals, and realistic time boundaries that stick.",
    icon: "Clock3",
    gradient: "from-sky-300/30 via-cyan-300/20 to-emerald-300/20",
    accent: "text-sky-100",
    focus: ["planning", "priorities", "deadlines"]
  },
  {
    title: "Productivity",
    description: "Build focus systems, reduce procrastination, and protect deep work windows.",
    icon: "Target",
    gradient: "from-cyan-300/30 via-emerald-300/20 to-blue-300/20",
    accent: "text-cyan-100",
    focus: ["focus blocks", "task flow", "output"]
  },
  {
    title: "Study Routine",
    description: "Create a stable study cadence, memory-friendly review cycles, and exam pacing.",
    icon: "GraduationCap",
    gradient: "from-indigo-400/30 via-sky-300/20 to-violet-300/20",
    accent: "text-indigo-100",
    focus: ["revision", "exam prep", "consistency"]
  },
  {
    title: "Work Routine",
    description: "Improve workday structure, meeting recovery, task batching, and energy management.",
    icon: "BriefcaseBusiness",
    gradient: "from-slate-300/30 via-cyan-300/20 to-teal-300/20",
    accent: "text-slate-100",
    focus: ["work blocks", "energy", "delivery"]
  },
  {
    title: "Learning Languages",
    description: "Build a daily language practice loop with review, speaking, and vocabulary gains.",
    icon: "Languages",
    gradient: "from-emerald-300/30 via-sky-300/20 to-cyan-300/20",
    accent: "text-emerald-100",
    focus: ["vocabulary", "speaking", "review"]
  },
  {
    title: "Writing",
    description: "Develop a writing habit with consistent output, drafts, and creative momentum.",
    icon: "PenLine",
    gradient: "from-pink-400/30 via-orange-300/20 to-yellow-200/20",
    accent: "text-pink-100",
    focus: ["drafting", "voice", "consistency"]
  },
  {
    title: "Content Creation",
    description: "Plan and produce content with a steady system for ideation, creation, and publishing.",
    icon: "Sparkles",
    gradient: "from-fuchsia-400/30 via-cyan-300/20 to-sky-300/20",
    accent: "text-fuchsia-100",
    focus: ["ideas", "publishing", "audience"]
  },
  {
    title: "Discipline",
    description: "Build reliable follow-through, reduce avoidance, and anchor progress with better systems.",
    icon: "Repeat2",
    gradient: "from-slate-400/30 via-cyan-300/20 to-blue-300/20",
    accent: "text-slate-100",
    focus: ["consistency", "follow-through", "self-control"]
  }
];

export const dashboardStats: DashboardStat[] = [
  { label: "Recovery streak", value: "18 days", change: "+3 this week" },
  { label: "AI wellness score", value: "82/100", change: "+7 trend" },
  { label: "Craving intensity", value: "3.4/10", change: "-22%" },
  { label: "Sleep consistency", value: "88%", change: "+11%" }
];

export const landingStats = [
  { label: "Recovery plans generated", value: "18k+" },
  { label: "Average craving reduction", value: "31%" },
  { label: "Private anonymous sessions", value: "74%" },
  { label: "Daily support interactions", value: "9.2k" }
];

const growthQuestionSet: Array<{
  id: string;
  label: string;
  helper: string;
  type: "slider" | "text" | "timeline" | "chips";
  options?: string[];
  min?: number;
  max?: number;
}> = [
  {
    id: "growth-goal",
    label: "What specific outcome would feel like real progress?",
    helper: "Examples: speak more confidently, build a gym habit, ship code, or stay consistent with study.",
    type: "text"
  },
  {
    id: "growth-time",
    label: "How much time can you realistically give this each day?",
    helper: "The plan should match your actual schedule, not an ideal one.",
    type: "slider",
    min: 1,
    max: 10
  },
  {
    id: "growth-blockers",
    label: "What usually breaks the habit or skill routine?",
    helper: "Low energy, perfectionism, fear, boredom, distraction, or not knowing the next step.",
    type: "chips",
    options: ["Low energy", "Perfectionism", "Fear", "Boredom", "Distraction", "No structure"]
  }
];

export const onboardingQuestionBank: Record<
  string,
  Array<{
    id: string;
    label: string;
    helper: string;
    type: "slider" | "text" | "timeline" | "chips";
    options?: string[];
    min?: number;
    max?: number;
  }>
> = {
  "Smoking Addiction": [
    {
      id: "smoking-severity",
      label: "How strong is the smoking urge on your hardest day?",
      helper: "Give the AI a realistic sense of how intense the craving feels.",
      type: "slider",
      min: 1,
      max: 10
    },
    {
      id: "smoking-triggers",
      label: "Which moments pull you toward smoking most?",
      helper: "Stress, coffee, driving, after meals, social situations, loneliness, or something else.",
      type: "chips",
      options: ["Stress", "Coffee", "After meals", "Driving", "Social pressure", "Loneliness"]
    },
    {
      id: "smoking-history",
      label: "What has happened in past quit attempts?",
      helper: "Mention what helped a little and what quickly broke down.",
      type: "text"
    }
  ],
  Anxiety: [
    {
      id: "anxiety-body",
      label: "How much does anxiety show up in your body right now?",
      helper: "Think racing heart, tight chest, nausea, trembling, or restlessness.",
      type: "slider",
      min: 1,
      max: 10
    },
    {
      id: "anxiety-time",
      label: "When does anxiety usually spike?",
      helper: "The AI uses this to place calming routines before the hardest window.",
      type: "timeline"
    },
    {
      id: "anxiety-thoughts",
      label: "What thoughts usually arrive when anxiety peaks?",
      helper: "You can write short phrases, fears, or patterns you notice.",
      type: "text"
    }
  ],
  Stress: [
    {
      id: "stress-load",
      label: "How overloaded do you feel this week?",
      helper: "Be honest so the system does not build a plan that is too heavy.",
      type: "slider",
      min: 1,
      max: 10
    },
    {
      id: "stress-sources",
      label: "What is driving the stress most right now?",
      helper: "Work, money, relationships, studies, health, family, or uncertainty.",
      type: "chips",
      options: ["Work", "Money", "Relationships", "Studies", "Health", "Family", "Uncertainty"]
    },
    {
      id: "stress-recovery",
      label: "What does your body or mind do when it can no longer cope well?",
      helper: "Examples: numb out, shut down, overeat, scroll, panic, lash out, or freeze.",
      type: "text"
    }
  ],
  "Public Speaking": growthQuestionSet,
  Coding: growthQuestionSet,
  Fitness: growthQuestionSet,
  Meditation: growthQuestionSet,
  Reading: growthQuestionSet,
  "Communication Skills": growthQuestionSet,
  "Confidence Building": growthQuestionSet,
  "Time Management": growthQuestionSet,
  Productivity: growthQuestionSet,
  "Study Routine": growthQuestionSet,
  "Work Routine": growthQuestionSet,
  "Learning Languages": growthQuestionSet,
  Writing: growthQuestionSet,
  "Content Creation": growthQuestionSet,
  Discipline: growthQuestionSet
};

export const quickChatPrompts = [
  "I feel like smoking",
  "I had a panic attack",
  "I relapsed today",
  "I feel depressed",
  "I cannot follow the routine",
  "I want to quit social media",
  "My stress is getting too high",
  "I need a calming routine for tonight"
];

export const demoPlan: RecoveryPlan = {
  dailyRoutine: [
    "Wake at 7:00 AM, hydrate, and review your calm start card before touching your phone.",
    "Take a 12 minute walk after breakfast to reduce morning cortisol and urge carryover.",
    "Use a 3-minute breathing reset before your highest-risk trigger window."
  ],
  weeklyGoals: [
    "Complete 5 mindful check-ins.",
    "Reduce addictive behavior exposure by 30% using blockers and boundaries.",
    "Ask one trusted person for one concrete support action."
  ],
  monthlyMilestones: [
    "Build a stable sleep window within a 45-minute range.",
    "Reduce relapse frequency by at least 40%.",
    "Create a sustainable replacement habit for the strongest trigger window."
  ],
  longTermRoadmap: [
    "Month 1: stabilize safety, sleep, and triggers.",
    "Month 2: reinforce replacement habits and accountability.",
    "Month 3: deepen resilience, identity repair, and future-proof relapse prevention."
  ],
  sleepPlan: [
    "Start digital sunset 60 minutes before bed.",
    "Lower room brightness and avoid stimulant content after 9 PM.",
    "Use a guided body scan when cravings show up near bedtime."
  ],
  dietSuggestions: [
    "Eat protein at breakfast and lunch to reduce energy crashes.",
    "Keep a hydration bottle nearby during craving windows.",
    "Prepare one easy low-effort recovery meal in advance."
  ],
  exerciseRecommendations: [
    "20-minute brisk walk 5 days per week.",
    "Short mobility session after stress spikes.",
    "Two full-body strength sessions weekly."
  ],
  meditationRoutines: [
    "Box breathing for 4 rounds during anxiety or cravings.",
    "5-minute grounding audio after work or study.",
    "Evening gratitude reflection with one compassionate self-check."
  ],
  dopamineDetoxPlan: [
    "Phone outside the bedroom.",
    "No high-stimulation apps for the first 45 minutes after waking.",
    "Replace one scrolling block with music-free silence or journaling."
  ],
  triggerAvoidanceStrategy: [
    "Map top 3 emotional triggers and assign a counter-action to each.",
    "Use app blockers and environment changes during high-risk hours.",
    "Pause and message support before urges turn into action."
  ],
  emergencyCopingMethods: [
    "5-4-3-2-1 grounding sequence.",
    "Cold water on hands plus 10 slow exhalations.",
    "Urgent support banner and emergency contact prompt if thoughts feel unsafe."
  ],
  relapsePreventionPlan: [
    "Treat slips as data, not identity.",
    "Log trigger, emotion, time, and what support was missing.",
    "Reduce next-day plan intensity and rebuild immediately."
  ],
  mentalHealthSuggestions: [
    "Use therapy support if anxiety, depression, panic, or trauma are rising.",
    "Keep one daily supportive micro-win that does not depend on motivation.",
    "Review your wellness score weekly and adjust stress load early."
  ],
  habitReplacementStrategies: [
    "Replace doomscrolling with a 7-minute walk and voice note reflection.",
    "Swap late-night trigger behavior with tea, journaling, or stretching.",
    "Use focus playlists only during planned work blocks."
  ],
  focusPlans: [
    "Two 25-minute deep work blocks before noon.",
    "One distraction-free admin block after lunch.",
    "End day with a 10-minute reset ritual."
  ],
  motivationalInsights: [
    "You do not need a perfect week to create real recovery momentum.",
    "Every reduced urge loop is evidence that your system is learning.",
    "Your plan should feel humane enough to repeat, not heroic enough to break."
  ],
  therapyUrgency: {
    level: "moderate",
    reason:
      "Patterns suggest meaningful emotional strain with recurring relapse pressure. Therapist support would likely improve outcomes."
  }
};
