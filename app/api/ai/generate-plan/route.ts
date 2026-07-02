import { NextResponse } from "next/server";

import { getOpenAIClient } from "@/lib/ai/openai";
import { planSystemPrompt } from "@/lib/ai/prompts";
import { demoPlan } from "@/lib/constants";
import { buildDeterministicPlan, calculateInsight } from "@/lib/recovery-engine";
import { intakeSchema } from "@/lib/schemas";
import { getRequestKey, rateLimit } from "@/lib/security/rate-limit";
import type { GeneratedPlanResponse, IntakePayload, RecoveryPlan } from "@/types";

function normalizePlan(raw: unknown): RecoveryPlan {
  return {
    ...demoPlan,
    ...(typeof raw === "object" && raw !== null ? raw : {})
  };
}

export async function POST(request: Request) {
  const limiter = rateLimit(getRequestKey(request.headers), 12, 60_000);
  if (!limiter.allowed) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  const body = await request.json();
  const parsed = intakeSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid intake payload" }, { status: 400 });
  }

  const payload = parsed.data as IntakePayload;
  const client = getOpenAIClient();
  const deterministicPlan = buildDeterministicPlan(payload);
  const insight = calculateInsight(payload);

  if (!client) {
    const fallback: GeneratedPlanResponse = {
      plan: deterministicPlan,
      insight,
      source: "demo"
    };
    return NextResponse.json(fallback);
  }

  const response = await client.responses.create({
    model: process.env.OPENAI_MODEL ?? "gpt-5.2",
    instructions: planSystemPrompt,
    input: [
      {
        role: "user",
        content: [
          {
            type: "input_text",
            text: `Create a JSON object with this shape:
{
  "plan": { ...MindRecoverRecoveryPlan },
  "insight": {
    "recoveryScore": number,
    "wellnessScore": number,
    "motivationSignal": "fragile" | "steady" | "strong",
    "relapseRisk": "low" | "moderate" | "high",
    "supportStyle": "calming" | "structured" | "protective",
    "summary": string
  }
}

Use supportive, non-clinical, privacy-first language and respect safety escalation.
User intake:
${JSON.stringify(payload, null, 2)}`
          }
        ]
      }
    ]
  });

  const output = response.output_text;

  try {
    const parsedOutput = JSON.parse(output) as Partial<GeneratedPlanResponse>;
    return NextResponse.json({
      plan: normalizePlan(parsedOutput.plan),
      insight: parsedOutput.insight ?? insight,
      source: "openai"
    } satisfies GeneratedPlanResponse);
  } catch {
    return NextResponse.json({
      plan: deterministicPlan,
      insight,
      raw: output,
      source: "openai-fallback"
    } satisfies GeneratedPlanResponse);
  }
}
