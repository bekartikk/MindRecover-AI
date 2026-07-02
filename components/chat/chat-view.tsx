"use client";

import { useMemo, useState } from "react";
import { Bot, LoaderCircle, SendHorizonal, Sparkles, TriangleAlert } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { pushToast } from "@/components/ui/toaster";
import { Textarea } from "@/components/ui/textarea";
import { VoiceInputButton } from "@/components/ui/voice-input-button";
import { demoChat } from "@/lib/demo-data";
import { quickChatPrompts } from "@/lib/constants";
import type { ChatMessage } from "@/types";

export function ChatView() {
  const [messages, setMessages] = useState<ChatMessage[]>(demoChat);
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(false);
  const [typing, setTyping] = useState(false);
  const [crisisDetected, setCrisisDetected] = useState(false);

  const supportTone = useMemo(() => {
    if (crisisDetected) return "High-care mode";
    if (messages.some((message) => message.content.toLowerCase().includes("panic"))) return "Calming mode";
    return "Coach mode";
  }, [crisisDetected, messages]);

  async function sendMessage(content: string) {
    const trimmed = content.trim();
    if (!trimmed || loading) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
      createdAt: "Now"
    };

    setMessages((current) => [...current, userMessage]);
    setDraft("");
    setLoading(true);
    setTyping(true);

    try {
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: trimmed,
          history: messages.map((message) => ({
            role: message.role,
            content: message.content
          })),
          categories: ["Stress", "Anxiety"],
          contextSummary: "User is using MindRecover AI chat to get adaptive recovery support."
        })
      });

      const data = (await response.json()) as { reply?: string; crisis?: boolean; error?: string };

      if (!response.ok || !data.reply) {
        throw new Error(data.error || "Chat failed");
      }

      setCrisisDetected(Boolean(data.crisis));
      setMessages((current) => [
        ...current,
        {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          content: data.reply ?? "I am here with you. Let's slow this down together.",
          createdAt: "Now",
          moodHint: data.crisis ? "alert" : "supportive"
        }
      ]);
    } catch (error) {
      pushToast({
        title: "Chat unavailable",
        description: error instanceof Error ? error.message : "Could not reach the AI coach."
      });
    } finally {
      setLoading(false);
      setTyping(false);
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1.18fr_0.82fr]">
      <Card className="relative overflow-hidden p-6">
        <div className="absolute right-0 top-0 h-36 w-36 rounded-lg bg-cyan-300/10 blur-3xl" />
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-100">Global AI recovery coach</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-white">Support that adapts to the moment</h2>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-300">
              The coach is designed for cravings, panic, depression, relapse, stress, and "I cannot do this today" moments.
            </p>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-cyan-100">
            {supportTone}
          </div>
        </div>

        {crisisDetected ? (
          <div className="mt-5 flex items-start gap-3 rounded-[24px] border border-rose-300/20 bg-rose-400/10 p-4 text-sm text-rose-50">
            <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0" />
            <div>
              Crisis language was detected. This UI should escalate emergency resources and encourage immediate human support.
            </div>
          </div>
        ) : null}

        <div className="mt-6 space-y-4">
          {messages.map((message, index) => (
            <div
              key={message.id}
              className={`max-w-[88%] rounded-[30px] px-5 py-4 text-sm leading-7 transition-all ${
                message.role === "assistant"
                  ? "bg-cyan-300/12 text-cyan-50"
                  : "ml-auto bg-white/8 text-slate-100"
              } ${index === messages.length - 1 ? "shadow-lg shadow-cyan-900/10" : ""}`}
            >
              <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-slate-400">
                {message.role === "assistant" ? <Bot className="h-3.5 w-3.5" /> : <Sparkles className="h-3.5 w-3.5" />}
                {message.role === "assistant" ? "MindRecover AI" : "You"}
              </div>
              <p>{message.content}</p>
              <p className="mt-2 text-xs text-slate-400">{message.createdAt}</p>
            </div>
          ))}
          {typing ? (
            <div className="max-w-[40%] rounded-lg bg-white/8 px-5 py-4 text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <LoaderCircle className="h-4 w-4 animate-spin" />
                MindRecover AI is thinking...
              </div>
            </div>
          ) : null}
        </div>

        <div className="mt-6 space-y-3">
          <Textarea
            placeholder="I feel like smoking. I relapsed today. I had a panic attack. I need a gentler plan for tonight..."
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
          />
          <div className="flex flex-wrap gap-3">
            <VoiceInputButton onTranscript={(value) => setDraft(value)} />
            <Button className="flex-1 justify-center" onClick={() => sendMessage(draft)}>
              {loading ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <SendHorizonal className="h-4 w-4" />}
              Send to AI coach
            </Button>
          </div>
        </div>
      </Card>

      <div className="space-y-6">
        <Card className="p-6">
          <h3 className="font-display text-2xl font-semibold text-white">Quick support prompts</h3>
          <div className="mt-5 grid gap-3">
            {quickChatPrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => setDraft(prompt)}
                className="rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-left text-sm text-slate-200 transition hover:bg-white/10"
              >
                {prompt}
              </button>
            ))}
          </div>
        </Card>
        <Card className="p-6">
          <h3 className="font-display text-2xl font-semibold text-white">AI quick actions</h3>
          <div className="mt-4 grid gap-3 text-sm text-slate-300">
            <div className="rounded-lg border border-white/10 bg-white/5 p-4">Start a 60-second breathing reset</div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-4">Lower tonight&apos;s recovery plan intensity</div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-4">Generate an emergency coping card</div>
          </div>
        </Card>
      </div>
    </div>
  );
}
