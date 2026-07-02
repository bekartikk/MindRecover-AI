import { NextResponse } from "next/server";

import { getOpenAIClient } from "@/lib/ai/openai";
import { planSystemPrompt } from "@/lib/ai/prompts";
import { buildDeterministicPlan, calculateInsight } from "@/lib/recovery-engine";
import { adaptPlanSchema } from "@/lib/schemas";
import { getRequestKey, rateLimit } from "@/lib/security/rate-limit";
import type { IntakePayload } from "@/types";

export async function POST(request: Request) {
  const limiter = rateLimit(getRequestKey(request.headers), 15, 60_000);
  if (!limiter.allowed) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  const body = await request.json();
  const parsed = adaptPlanSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid adaptation payload" }, { status: 400 });
  }

  const client = getOpenAIClient();
  const syntheticPayload: IntakePayload = {
    categories: ["Stress"],
    summary: parsed.data.note,
    severity: Math.max(4, parsed.data.recentStressLevel ?? 6),
    sleepHours: 6,
    stressLevel: parsed.data.recentStressLevel ?? 7,
    relapseHistory: parsed.data.currentPlanSummary,
    goals: "Regain consistency safely",
    mood: parsed.data.eventType,
    triggers: [parsed.data.eventType]
  };
  const plan = buildDeterministicPlan(syntheticPayload);
  const insight = calculateInsight(syntheticPayload);

  if (!client) {
    return NextResponse.json({
      plan,
      insight,
      adaptationSummary:
        "Fallback mode: reduce next-day intensity, increase support prompts, and soften routine pressure.",
      source: "demo"
    });
  }

  const response = await client.responses.create({
    model: process.env.OPENAI_MODEL ?? "gpt-5.2",
    instructions: planSystemPrompt,
    input: `Adapt the user's current plan after this event and summarize the changes.\n${JSON.stringify(
      parsed.data,
      null,
      2
    )}`
  });

  return NextResponse.json({
    adaptationSummary: response.output_text,
    plan,
    insight,
    source: "openai"
  });
}
