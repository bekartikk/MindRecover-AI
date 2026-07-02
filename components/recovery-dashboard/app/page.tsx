'use client'

import { StreakCard } from '@/components/streak-card'
import { MetricCards } from '@/components/metric-cards'
import { MoodChart } from '@/components/mood-chart'
import { QuickLogDialog } from '@/components/quick-log-dialog'
import { Leaf } from 'lucide-react'

export default function DashboardPage() {
  // Mock data - replace with real data from your backend
  const streakDays = 47
  const moodScore = 7
  const tasksDone = 3
  const journalEntries = 4

  return (
    <main className="min-h-screen bg-gradient-to-br from-background to-background/50">
      {/* Header */}
      <header className="border-b border-border bg-white/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Recovery Dashboard</h1>
                <p className="text-sm text-muted-foreground">Your journey to wellness</p>
              </div>
            </div>
            <QuickLogDialog />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-8">
          {/* Streak Card */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <StreakCard days={streakDays} />
            </div>
            <div className="flex flex-col justify-center space-y-4">
              <div className="rounded-lg bg-white/50 backdrop-blur-sm p-6 border border-border">
                <h2 className="text-lg font-semibold text-foreground mb-3">Welcome Back</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Every day is a new opportunity to invest in your recovery. Take it one step at a
                  time, celebrate the small wins, and be kind to yourself.
                </p>
              </div>
              <div className="rounded-lg bg-gradient-to-br from-accent/5 to-primary/5 p-6 border border-border">
                <p className="text-sm text-foreground font-medium">💪 Today&apos;s Affirmation</p>
                <p className="text-sm text-muted-foreground mt-2">
                  &quot;I am stronger than my struggles and worthy of recovery.&quot;
                </p>
              </div>
            </div>
          </div>

          {/* Metric Cards */}
          <div>
            <h2 className="text-lg font-semibold text-foreground mb-4">Your Progress</h2>
            <MetricCards
              moodScore={moodScore}
              tasksDone={tasksDone}
              journalEntries={journalEntries}
            />
          </div>

          {/* Mood Chart */}
          <div>
            <MoodChart />
          </div>

          {/* Resources Footer */}
          <div className="rounded-lg bg-white/50 backdrop-blur-sm p-8 border border-border text-center">
            <p className="text-sm text-muted-foreground mb-4">
              Remember: You&apos;re not alone on this journey.
            </p>
            <div className="flex flex-wrap gap-3 justify-center text-xs">
              <button className="px-4 py-2 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
                Crisis Support
              </button>
              <button className="px-4 py-2 rounded-full bg-accent/10 text-accent hover:bg-accent/20 transition-colors">
                Find Groups
              </button>
              <button className="px-4 py-2 rounded-full bg-secondary/10 text-secondary hover:bg-secondary/20 transition-colors">
                Resources
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
