import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BrainCircuit,
  LockKeyhole,
  ShieldCheck,
  Sparkles
} from "lucide-react";

import { FAQ } from "@/components/marketing/faq";
import { FeatureGrid } from "@/components/marketing/feature-grid";
import { Hero } from "@/components/marketing/hero";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteNav } from "@/components/marketing/site-nav";
import { Testimonials } from "@/components/marketing/testimonials";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const storySteps = [
  {
    title: "1. Tell the truth safely",
    copy:
      "Onboarding and adaptive intake gather habits, symptoms, emotions, triggers, stress, sleep, lifestyle, and life context with privacy-first guidance."
  },
  {
    title: "2. Get a living recovery system",
    copy:
      "The AI creates daily routines, weekly goals, monthly milestones, recovery coaching, emotional regulation steps, and therapy urgency guidance."
  },
  {
    title: "3. Adapt after real life happens",
    copy:
      "Relapse, panic, low motivation, burnout, cravings, and difficult routines trigger calmer regeneration instead of guilt."
  }
];

export default function HomePage() {
  return (
    <>
      <SiteNav />
      <Hero />
      <FeatureGrid />

      <section id="how-it-works" className="py-20">
        <div className="section-shell">
          <div className="mb-10 max-w-3xl">
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-100">How AI helps you recover</p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-white sm:text-5xl">
              Recovery support that understands behavior, not just goals.
            </h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {storySteps.map((step) => (
              <Card key={step.title} className="rounded-[32px] p-8">
                <h3 className="font-display text-2xl font-semibold text-white">{step.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-300">{step.copy}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="section-shell grid gap-6 xl:grid-cols-[0.94fr_1.06fr]">
          <Card className="rounded-[34px] p-8">
            <div className="flex items-center gap-3 text-cyan-100">
              <BrainCircuit className="h-5 w-5" />
              <p className="text-sm font-semibold uppercase tracking-[0.2em]">Adaptive recovery engine</p>
            </div>
            <h2 className="mt-4 font-display text-3xl font-semibold text-white">
              Plans do not stay static after relapse, panic, or low-energy days.
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              MindRecover AI can lower plan intensity, move difficult tasks, increase calming support, raise accountability, and rebuild routines from updated behavior patterns instead of pretending every week is ideal.
            </p>
            <div className="mt-6 grid gap-3">
              {[
                "Daily routines with recovery pacing",
                "Weekly milestones with realistic pressure",
                "Monthly roadmap adjustments after setbacks",
                "Emergency coping cards and trigger defense"
              ].map((item) => (
                <div key={item} className="rounded-[24px] border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
                  {item}
                </div>
              ))}
            </div>
          </Card>

          <Card className="rounded-[34px] p-8">
            <div className="flex items-center gap-3 text-cyan-100">
              <Sparkles className="h-5 w-5" />
              <p className="text-sm font-semibold uppercase tracking-[0.2em]">Recovery timeline</p>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {[
                ["Day 1", "Stabilize the nervous system and reduce the easiest trigger access."],
                ["Week 1", "Build a humane daily rhythm and protect the highest-risk window."],
                ["Month 1", "Lower relapse frequency, improve sleep, and add one strong support layer."],
                ["Month 3", "Shift from survival routines into sustainable identity-level recovery."]
              ].map(([title, body]) => (
                <div key={title} className="rounded-[24px] border border-white/10 bg-white/5 p-4">
                  <p className="text-sm uppercase tracking-[0.18em] text-cyan-100">{title}</p>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{body}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      <section className="py-20">
        <div className="section-shell grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <Card className="rounded-[32px] p-8">
            <div className="flex items-center gap-3 text-amber-200">
              <AlertTriangle className="h-5 w-5" />
              <p className="text-sm font-semibold uppercase tracking-[0.2em]">Emergency support notice</p>
            </div>
            <h2 className="mt-4 font-display text-3xl font-semibold text-white">
              Crisis support must stay bigger than the AI.
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              If someone reports self-harm thoughts, suicidal thinking, dangerous withdrawal, overdose risk, or
              extreme mental distress, the platform should immediately encourage crisis support, local emergency
              care, or urgent professional help.
            </p>
            <Link href="/emergency" className="mt-6 inline-block">
              <Button variant="secondary">
                View emergency support
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </Card>
          <Card className="rounded-[32px] p-8">
            <div className="flex items-center gap-3 text-mint-100">
              <LockKeyhole className="h-5 w-5" />
              <p className="text-sm font-semibold uppercase tracking-[0.2em]">Privacy-first architecture</p>
            </div>
            <h2 className="mt-4 font-display text-3xl font-semibold text-white">
              People share more honestly when the product earns trust.
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              MindRecover AI is structured around anonymous mode, export and delete controls, privacy dashboards,
              secure authentication, and user-facing language that reassures people their most vulnerable stories are
              treated with care.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-200">
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Anonymous mode</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Export your data</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Delete your history</span>
            </div>
          </Card>
        </div>
      </section>

      <Testimonials />
      <FAQ />

      <section className="pb-20">
        <div className="section-shell">
          <Card className="rounded-[40px] bg-gradient-to-r from-cyan-400/10 via-white/8 to-mint-300/10 p-10 text-center">
            <div className="mx-auto mb-4 inline-flex rounded-full border border-white/10 bg-white/8 p-3">
              <ShieldCheck className="h-5 w-5 text-cyan-100" />
            </div>
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-100">Start when you are ready</p>
            <h2 className="mt-4 font-display text-4xl font-semibold text-white sm:text-5xl">
              Recovery can feel premium, private, and deeply human.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-300">
              Create a recovery system that understands addiction, stress, anxiety, depression, panic attacks, and
              burnout in one emotionally intelligent product experience.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/signup">
                <Button size="xl">Create account</Button>
              </Link>
              <Link href="/dashboard">
                <Button variant="secondary" size="xl">
                  Open demo dashboard
                </Button>
              </Link>
              <Link href="/brain">
                <Button variant="secondary" size="xl">
                  Open project brain
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>
      <SiteFooter />
    </>
  );
}
