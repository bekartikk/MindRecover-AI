import type { ChatMessage } from "@/types";

export const demoChat: ChatMessage[] = [
  {
    id: "msg-1",
    role: "assistant",
    content:
      "I’m here with you. Let’s slow this down first. Put both feet on the floor and take 4 slow exhales with me.",
    createdAt: "Today, 8:10 PM"
  },
  {
    id: "msg-2",
    role: "user",
    content: "I feel like smoking after a stressful meeting.",
    createdAt: "Today, 8:11 PM"
  },
  {
    id: "msg-3",
    role: "assistant",
    content:
      "That makes sense. Stress is the trigger, not failure. Drink water, step away from the cue, and do a 90-second reset. I’m lowering tonight’s routine intensity and moving your hardest task to tomorrow morning.",
    createdAt: "Today, 8:11 PM"
  }
];

export const weeklyMoodData = [
  { day: "Mon", mood: 6.5, cravings: 4.2, sleep: 6.8 },
  { day: "Tue", mood: 6.9, cravings: 3.7, sleep: 7.1 },
  { day: "Wed", mood: 5.8, cravings: 6.1, sleep: 5.9 },
  { day: "Thu", mood: 7.2, cravings: 3.3, sleep: 7.4 },
  { day: "Fri", mood: 7.5, cravings: 2.7, sleep: 7.8 },
  { day: "Sat", mood: 7.9, cravings: 2.9, sleep: 8.1 },
  { day: "Sun", mood: 8.1, cravings: 2.4, sleep: 8.0 }
];

export const habitReductionData = [
  { week: "W1", use: 100 },
  { week: "W2", use: 82 },
  { week: "W3", use: 68 },
  { week: "W4", use: 55 }
];
