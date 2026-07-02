"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  Bot,
  ChartNoAxesCombined,
  Brain,
  HeartHandshake,
  LayoutDashboard,
  Settings
} from "lucide-react";

import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/plan", label: "Recovery plan", icon: HeartHandshake },
  { href: "/analytics", label: "Analytics", icon: ChartNoAxesCombined },
  { href: "/chat", label: "AI chat", icon: Bot },
  { href: "/brain", label: "Project brain", icon: Brain },
  { href: "/notifications", label: "Notifications", icon: Bell },
  { href: "/settings", label: "Settings", icon: Settings }
] as const;

export function AppShell({
  title,
  description,
  children
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen">
      <div className="section-shell grid min-h-screen gap-6 py-6 lg:grid-cols-[260px_1fr]">
        <aside className="glass-panel hidden rounded-[32px] p-5 lg:block">
          <div className="mb-8">
            <Link href="/dashboard" className="font-display text-xl font-semibold text-white">
              MindRecover AI
            </Link>
            <p className="mt-2 text-sm text-slate-400">Private AI-powered recovery and wellness support.</p>
          </div>
          <nav className="grid gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition",
                    active
                      ? "bg-cyan-300/15 text-white"
                      : "text-slate-300 hover:bg-white/8 hover:text-white"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-8 rounded-[28px] border border-cyan-300/10 bg-cyan-300/8 p-4 text-sm text-cyan-50">
            High-risk moments should always surface crisis help and human support options.
          </div>
        </aside>

        <main className="space-y-6">
          <div className="glass-panel flex flex-wrap items-center justify-between gap-4 rounded-[28px] p-5">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-cyan-100">Protected workspace</p>
              <h1 className="mt-2 font-display text-3xl font-semibold text-white">{title}</h1>
              <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-300">{description}</p>
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Button variant="secondary">Anonymous mode active</Button>
            </div>
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
