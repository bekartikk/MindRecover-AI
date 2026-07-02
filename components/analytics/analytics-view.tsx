"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

import { Card } from "@/components/ui/card";
import { habitReductionData, weeklyMoodData } from "@/lib/demo-data";

export function AnalyticsView() {
  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <Card className="rounded-[30px] p-6">
        <h2 className="font-display text-2xl font-semibold text-white">Habit reduction graph</h2>
        <div className="mt-6 h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={habitReductionData}>
              <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
              <XAxis dataKey="week" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip />
              <Bar dataKey="use" radius={[12, 12, 0, 0]} fill="#67e8f9" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
      <Card className="rounded-[30px] p-6">
        <h2 className="font-display text-2xl font-semibold text-white">Weekly report highlights</h2>
        <div className="mt-6 space-y-4 text-sm text-slate-300">
          {weeklyMoodData.map((item) => (
            <div key={item.day} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              {item.day}: mood {item.mood}/10, cravings {item.cravings}/10, sleep {item.sleep} hrs
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
