import { NextResponse } from "next/server";

import { getOpenAIClient } from "@/lib/ai/openai";
import { chatSystemPrompt } from "@/lib/ai/prompts";
import { chatSchema } from "@/lib/schemas";
import { getRequestKey, rateLimit } from "@/lib/security/rate-limit";

const fallbackReply =
  "I'm here with you. Let's make this smaller first: breathe out slowly, get some water, and move away from the trigger. If you feel unsafe or at risk, contact emergency or crisis support now.";

function detectCrisis(message: string) {
  const lower = message.toLowerCase();
  return ["suicide", "kill myself", "hurt myself", "self harm", "overdose"].some((keyword) =>
    lower.includes(keyword)
  );
}

function createTextStream(text: string) {
  const encoder = new TextEncoder();
  const words = text.split(" ");

  return new ReadableStream({
    start(controller) {
      let index = 0;
      const interval = setInterval(() => {
        if (index >= words.length) {
          controller.close();
          clearInterval(interval);
          return;
        }

        controller.enqueue(encoder.encode(`${words[index]} `));
        index += 1;
      }, 30);
    }
  });
}

export async function POST(request: Request) {
  const limiter = rateLimit(getRequestKey(request.headers), 25, 60_000);
  if (!limiter.allowed) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  const body = await request.json();
  const parsed = chatSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid chat payload" }, { status: 400 });
  }

  const { message, stream, history = [], categories = [], contextSummary = "" } = parsed.data;
  const crisis = detectCrisis(message);
  const client = getOpenAIClient();
  const fallback = crisis
    ? "You may be in immediate danger. Please contact local emergency or crisis support right now, and reach out to a trusted person immediately. If you can, move toward another human being right now."
    : fallbackReply;

  if (!client) {
    if (stream) {
      return new Response(createTextStream(fallback), {
        headers: {
          "Content-Type": "text/plain; charset=utf-8"
        }
      });
    }

    return NextResponse.json({
      reply: fallback,
      source: "demo",
      crisis
    });
  }

  const response = await client.chat.completions.create({
    model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: `${chatSystemPrompt}\nCurrent categories: ${categories.join(", ") || "general recovery"}.\nContext summary: ${contextSummary || "none"}.\nIf crisis risk is present, recommend immediate human support clearly.`
      },
      ...history.map((entry) => ({
        role: entry.role,
        content: entry.content
      })),
      {
        role: "user",
        content: message
      }
    ]
  });

  const reply = response.choices[0]?.message?.content ?? fallback;

  if (stream) {
    return new Response(createTextStream(reply), {
      headers: {
        "Content-Type": "text/plain; charset=utf-8"
      }
    });
  }

  return NextResponse.json({
    reply,
    source: "openai",
    crisis
  });
}
