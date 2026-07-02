import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function ContactView() {
  return (
    <section className="py-20">
      <div className="section-shell grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-cyan-100">Contact</p>
          <h1 className="mt-3 font-display text-5xl font-semibold text-white">Talk to the team.</h1>
          <p className="mt-4 text-sm leading-7 text-slate-300">
            Use this page for support, partnerships, clinical review inquiries, or deployment planning.
          </p>
        </div>
        <Card className="rounded-[32px] p-8">
          <div className="grid gap-4">
            <Input placeholder="Your name" />
            <Input placeholder="Email address" type="email" />
            <Textarea placeholder="How can we help?" />
            <Button>Send message</Button>
          </div>
        </Card>
      </div>
    </section>
  );
}
