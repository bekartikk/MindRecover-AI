"use client";

import { motion } from "framer-motion";
import { ArrowRight, BrainCircuit, HeartPulse, ShieldCheck, Sparkles, Stars } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { landingStats } from "@/lib/constants";

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-16 pt-20 sm:pb-24 sm:pt-28">
      <div className="absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(circle_at_20%_20%,rgba(94,234,212,0.16),transparent_22%),radial-gradient(circle_at_80%_18%,rgba(125,211,252,0.14),transparent_24%)]" />
      <div className="section-shell grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-100"
          >
            <Sparkles className="h-4 w-4" />
            Adaptive AI recovery and mental wellness
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.04 }}
            className="font-display text-5xl font-bold leading-[0.92] text-white sm:text-6xl lg:text-7xl"
          >
            A private AI recovery system for addictions, anxiety, burnout, panic, and the days that feel impossible.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.09 }}
            className="mt-6 max-w-2xl text-lg leading-8 text-slate-300"
          >
            MindRecover AI analyzes behavior patterns, emotional load, triggers, sleep, cravings, and relapse history to create adaptive plans that become gentler or stronger when real life changes.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <Link href="/signup">
              <Button size="xl">
                Start your private recovery
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/onboarding">
              <Button variant="secondary" size="xl">
                Explore AI onboarding
              </Button>
            </Link>
          </motion.div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              "Anonymous mode and trust-first flows",
              "Crisis-aware support and escalation",
              "Living plans that adapt after relapse"
            ].map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + index * 0.05 }}
                className="glass-panel rounded-[28px] px-4 py-4 text-sm text-slate-200"
              >
                {item}
              </motion.div>
            ))}
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-4">
            {landingStats.map((item) => (
              <div key={item.label} className="rounded-[28px] border border-white/10 bg-white/5 px-4 py-5">
                <p className="font-display text-2xl font-semibold text-white">{item.value}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-slate-400">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative"
        >
          <div className="glass-panel-strong subtle-grid rounded-[36px] p-6">
            <div className="rounded-[30px] border border-white/10 bg-gradient-to-br from-cyan-300/10 via-white/5 to-mint-300/10 p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-cyan-100/80">
                    Live AI assistant preview
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-semibold text-white">
                    Emotion-aware recovery guidance
                  </h2>
                </div>
                <div className="rounded-full border border-white/10 bg-white/10 p-3">
                  <BrainCircuit className="h-6 w-6 text-cyan-200" />
                </div>
              </div>

              <div className="mt-6 grid gap-4">
                <div className="rounded-[28px] bg-white/8 p-4 text-sm text-slate-100">
                  "I had a panic attack and now I want to disappear for the rest of the day."
                </div>
                <div className="rounded-[28px] bg-cyan-400/14 p-4 text-sm text-cyan-50">
                  "You are safe with me right now. Ground first. I'm softening the rest of today's routine, moving your hardest task to tomorrow morning, and switching tonight into recovery mode."
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[28px] border border-white/10 bg-white/5 p-4">
                  <ShieldCheck className="mb-3 h-5 w-5 text-mint-200" />
                  <p className="text-sm text-slate-300">
                    Emergency banners and professional-care prompts surface immediately when risk signals rise.
                  </p>
                </div>
                <div className="rounded-[28px] border border-white/10 bg-white/5 p-4">
                  <HeartPulse className="mb-3 h-5 w-5 text-cyan-200" />
                  <p className="text-sm text-slate-300">
                    Plans evolve from mood trends, relapses, check-ins, sleep debt, and craving intensity.
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-[28px] border border-white/10 bg-white/5 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm text-slate-400">AI wellness score</p>
                    <p className="mt-1 font-display text-3xl font-semibold text-white">82 / 100</p>
                  </div>
                  <div className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-cyan-100">
                    Adaptive mode active
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -right-10 top-12 h-28 w-28 rounded-full bg-cyan-300/20 blur-3xl" />
          <div className="absolute -bottom-8 left-8 h-24 w-24 rounded-full bg-mint-300/20 blur-3xl" />
          <div className="absolute -left-6 top-1/3 hidden rounded-full border border-white/10 bg-white/10 p-3 text-cyan-100 lg:block">
            <Stars className="h-5 w-5" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
