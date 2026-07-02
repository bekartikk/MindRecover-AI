"use client";

import { useEffect, useState } from "react";
import { BrainCircuit, Clock3, RotateCw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { RecoveryCategory } from "@/types";

type BrainHistoryEntry = {
  timestamp: string;
  summary: string;
  changes: Array<{
    file: string;
    type: "added" | "updated" | "removed";
  }>;
};

type BrainData = {
  project: {
    name: string;
    tagline: string;
    status: string;
    sourceOfTruth: string;
  };
  overview: {
    whatItDoes: string[];
    currentCapabilities: string[];
    deploymentTargets: string[];
  };
  architecture: {
    routes: string[];
    apiRoutes: string[];
    collections: string[];
    envVars: string[];
  };
  history: BrainHistoryEntry[];
  snapshots: {
    lastUpdated: string | null;
    fileHashes: Record<string, string>;
  };
};

function EmptySkeleton() {
  return (
    <div className="grid gap-4">
      <Skeleton className="h-28 rounded-[30px]" />
      <div className="grid gap-4 xl:grid-cols-2">
        <Skeleton className="h-64 rounded-[30px]" />
        <Skeleton className="h-64 rounded-[30px]" />
      </div>
      <Skeleton className="h-64 rounded-[30px]" />
    </div>
  );
}

function ChangeBadge({ type }: { type: BrainHistoryEntry["changes"][number]["type"] }) {
  const styles: Record<typeof type, string> = {
    added: "border-emerald-300/20 bg-emerald-400/10 text-emerald-100",
    updated: "border-cyan-300/20 bg-cyan-400/10 text-cyan-100",
    removed: "border-rose-300/20 bg-rose-400/10 text-rose-100"
  };

  return (
    <span className={`rounded-full border px-3 py-1 text-xs uppercase tracking-[0.18em] ${styles[type]}`}>
      {type}
    </span>
  );
}

export function BrainView() {
  const [brain, setBrain] = useState<BrainData | null>(null);
  const [refreshing, setRefreshing] = useState(true);
  const [lastRefreshed, setLastRefreshed] = useState<string | null>(null);

  async function loadBrain() {
    setRefreshing(true);
    try {
      const response = await fetch("/api/brain", { cache: "no-store" });
      if (!response.ok) throw new Error("Could not load brain data");
      const data = (await response.json()) as { brain: BrainData; refreshedAt: string };
      setBrain(data.brain);
      setLastRefreshed(data.refreshedAt);
    } finally {
      setRefreshing(false);
    }
  }

  useEffect(() => {
    void loadBrain();
    const interval = window.setInterval(() => void loadBrain(), 15_000);
    return () => window.clearInterval(interval);
  }, []);

  if (!brain && refreshing) {
    return <EmptySkeleton />;
  }

  if (!brain) {
    return (
      <Card className="rounded-[30px] p-6">
        <p className="text-sm text-slate-300">No brain data found yet. Run `npm run brain:update` first.</p>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card className="rounded-[32px] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-100">Project brain</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-white">{brain.project.name}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-300">{brain.project.tagline}</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-cyan-100">
              {brain.project.status}
            </div>
            <Button variant="secondary" size="sm" onClick={() => void loadBrain()}>
              <RotateCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
              Refresh
            </Button>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-slate-400">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2">
            <Clock3 className="h-3.5 w-3.5" />
            Last updated: {brain.snapshots.lastUpdated ?? "never"}
          </span>
          {lastRefreshed ? <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2">API refreshed: {lastRefreshed}</span> : null}
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="rounded-[30px] p-6">
          <h3 className="font-display text-2xl font-semibold text-white">What this website does</h3>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
            {brain.overview.whatItDoes.map((item) => (
              <li key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                {item}
              </li>
            ))}
          </ul>
        </Card>
        <Card className="rounded-[30px] p-6">
          <h3 className="font-display text-2xl font-semibold text-white">Current capabilities</h3>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
            {brain.overview.currentCapabilities.map((item) => (
              <li key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                {item}
              </li>
            ))}
          </ul>
        </Card>
        <Card className="rounded-[30px] p-6">
          <h3 className="font-display text-2xl font-semibold text-white">Deployment targets</h3>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
            {brain.overview.deploymentTargets.map((item) => (
              <li key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                {item}
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="rounded-[30px] p-6">
          <h3 className="font-display text-2xl font-semibold text-white">Routes</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {brain.architecture.routes.map((item) => (
              <span key={item} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
                {item}
              </span>
            ))}
          </div>
        </Card>
        <Card className="rounded-[30px] p-6">
          <h3 className="font-display text-2xl font-semibold text-white">API routes</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {brain.architecture.apiRoutes.map((item) => (
              <span key={item} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
                {item}
              </span>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="rounded-[30px] p-6">
          <h3 className="font-display text-2xl font-semibold text-white">Firestore collections</h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-300">
            {brain.architecture.collections.map((item) => (
              <li key={item}>- {item}</li>
            ))}
          </ul>
        </Card>
        <Card className="rounded-[30px] p-6">
          <h3 className="font-display text-2xl font-semibold text-white">Environment variables</h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-300">
            {brain.architecture.envVars.map((item) => (
              <li key={item}>- {item}</li>
            ))}
          </ul>
        </Card>
        <Card className="rounded-[30px] p-6">
          <h3 className="font-display text-2xl font-semibold text-white">Brain signals</h3>
          <div className="mt-4 grid gap-3 text-sm text-slate-300">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">Auto-refreshes every 15 seconds</div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">Records file hash changes</div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">Keeps a rolling history log</div>
          </div>
        </Card>
      </div>

      <Card className="rounded-[30px] p-6">
        <h3 className="font-display text-2xl font-semibold text-white">Recent changes</h3>
        <div className="mt-4 grid gap-4">
          {brain.history.slice(0, 8).map((entry) => (
            <div key={entry.timestamp} className="rounded-[28px] border border-white/10 bg-white/5 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-medium text-white">{entry.summary}</p>
                <p className="text-xs text-slate-500">{entry.timestamp}</p>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {entry.changes.slice(0, 8).map((change) => (
                  <ChangeBadge key={`${entry.timestamp}-${change.file}`} type={change.type} />
                ))}
              </div>
              <ul className="mt-4 space-y-2 text-sm text-slate-300">
                {entry.changes.slice(0, 6).map((change) => (
                  <li key={`${entry.timestamp}-${change.file}-${change.type}`}>
                    {change.type}: {change.file}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
