"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { Activity, CalendarDays, HeartPulse, Sparkles } from "lucide-react";

import { Card } from "@/components/ui/card";
import { dashboardStats, demoPlan } from "@/lib/constants";
import { habitReductionData, weeklyMoodData } from "@/lib/demo-data";

const heatmap = [
  [1, 2, 4, 3, 6, 5, 4],
  [2, 3, 5, 4, 7, 6, 5],
  [3, 4, 6, 5, 8, 6, 4],
  [2, 3, 4, 4, 6, 5, 3],
  [1, 2, 3, 4, 5, 4, 3]
];

const adaptiveRecommendations = [
  "Tonight: keep the phone outside the bedroom.",
  "Tomorrow: start with a 12 minute walk before checking messages.",
  "This week: ask one support person for one concrete check-in."
];

export function DashboardWidgets() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {dashboardStats.map((stat) => (
          <Card key={stat.label} className="rounded-[28px] p-5">
            <p className="text-sm text-slate-400">{stat.label}</p>
            <p className="mt-3 font-display text-3xl font-semibold text-white">{stat.value}</p>
            <p className="mt-2 text-sm text-cyan-100">{stat.change}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card className="rounded-[30px] p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-cyan-100">Mood and cravings</p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-white">Recovery signals this week</h2>
            </div>
            <Activity className="h-5 w-5 text-cyan-200" />
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyMoodData}>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="day" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />
                <Line type="monotone" dataKey="mood" stroke="#5eead4" strokeWidth={3} />
                <Line type="monotone" dataKey="cravings" stroke="#7dd3fc" strokeWidth={3} />
                <Line type="monotone" dataKey="sleep" stroke="#c4b5fd" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="rounded-[30px] p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-cyan-100">Reduction curve</p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-white">Habit intensity trend</h2>
            </div>
            <HeartPulse className="h-5 w-5 text-cyan-200" />
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={habitReductionData}>
                <defs>
                  <linearGradient id="habitFill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="5%" stopColor="#67e8f9" stopOpacity={0.6} />
                    <stop offset="95%" stopColor="#67e8f9" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="week" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />
                <Area type="monotone" dataKey="use" stroke="#67e8f9" fill="url(#habitFill)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1fr_0.9fr]">
        <Card className="rounded-[30px] p-6">
          <div className="mb-4 flex items-center gap-3">
            <Sparkles className="h-5 w-5 text-cyan-200" />
            <h3 className="font-display text-xl font-semibold text-white">AI insights</h3>
          </div>
          <div className="space-y-4 text-sm leading-7 text-slate-300">
            <p>Your highest relapse window is 9:30 PM to 11:00 PM, especially when sleep debt is high.</p>
            <p>Weeks with 7+ hours of sleep reduced cravings by 31% in this demo profile.</p>
            <p>Social stress and unstructured evenings are the strongest emotional multipliers right now.</p>
          </div>
        </Card>
        <Card className="rounded-[30px] p-6">
          <div className="mb-4 flex items-center gap-3">
            <CalendarDays className="h-5 w-5 text-cyan-200" />
            <h3 className="font-display text-xl font-semibold text-white">Upcoming milestones</h3>
          </div>
          <ul className="space-y-4 text-sm text-slate-300">
            {demoPlan.monthlyMilestones.map((item) => (
              <li key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                {item}
              </li>
            ))}
          </ul>
        </Card>
        <Card className="rounded-[30px] p-6">
          <h3 className="font-display text-xl font-semibold text-white">Smart reminders</h3>
          <div className="mt-4 grid gap-3 text-sm text-slate-300">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">8:00 AM recovery check-in</div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">6:30 PM movement + hydration prompt</div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">9:15 PM digital sunset reminder</div>
          </div>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Card className="rounded-[30px] p-6">
          <div className="mb-4 flex items-center gap-3">
            <Activity className="h-5 w-5 text-cyan-200" />
            <h3 className="font-display text-xl font-semibold text-white">Progress heatmap</h3>
          </div>
          <div className="grid grid-cols-7 gap-2">
            {heatmap.flat().map((value, index) => (
              <div
                key={`${value}-${index}`}
                className="aspect-square rounded-xl border border-white/10"
                style={{
                  background: `rgba(103, 232, 249, ${0.08 + value * 0.08})`
                }}
                title={`Intensity ${value}`}
              />
            ))}
          </div>
        </Card>
        <Card className="rounded-[30px] p-6">
          <h3 className="font-display text-xl font-semibold text-white">Adaptive recommendations</h3>
          <div className="mt-4 grid gap-3">
            {adaptiveRecommendations.map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
                {item}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
