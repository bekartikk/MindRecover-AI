import Link from "next/link";

import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteNav } from "@/components/marketing/site-nav";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function EmergencySupportView() {
  return (
    <>
      <SiteNav />
      <section className="py-20">
        <div className="section-shell grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <Card className="rounded-[34px] p-8">
            <p className="text-sm uppercase tracking-[0.2em] text-rose-200">Emergency support</p>
            <h1 className="mt-3 font-display text-5xl font-semibold text-white">
              If you may harm yourself or someone else, get human help now.
            </h1>
            <p className="mt-5 text-sm leading-7 text-slate-300">
              MindRecover AI should never delay urgent support. If self-harm, suicide risk, overdose, dangerous withdrawal, or severe mental distress is present, contact local emergency services, a crisis hotline, or a trusted person immediately.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button>Call local emergency support</Button>
              <Link href="/contact">
                <Button variant="secondary">Contact support resources</Button>
              </Link>
            </div>
          </Card>
          <Card className="rounded-[34px] p-8">
            <h2 className="font-display text-3xl font-semibold text-white">Crisis-safe product requirements</h2>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-300">
              <li>Immediate emergency banners when self-harm or dangerous behavior is detected.</li>
              <li>Visible legal disclaimer that AI is not medical treatment.</li>
              <li>Escalation prompts to doctor, therapist, crisis line, or emergency room.</li>
              <li>Low-friction access to delete or hide sensitive chat previews.</li>
            </ul>
          </Card>
        </div>
      </section>
      <SiteFooter />
    </>
  );
}
