import { Card } from "@/components/ui/card";

export function AboutView() {
  return (
    <section className="py-20">
      <div className="section-shell grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-cyan-100">About</p>
          <h1 className="mt-3 font-display text-5xl font-semibold text-white">An emotionally intelligent recovery platform.</h1>
        </div>
        <Card className="rounded-[32px] p-8">
          <p className="text-sm leading-7 text-slate-300">
            MindRecover AI is designed as a modern premium SaaS-level wellness product that supports addiction recovery, mental health check-ins, privacy-focused journaling, and adaptive routines through AI-assisted guidance.
          </p>
        </Card>
      </div>
    </section>
  );
}
