'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Heart, CheckCircle, BookOpen } from 'lucide-react'

interface MetricCardsProps {
  moodScore: number
  tasksDone: number
  journalEntries: number
}

export function MetricCards({
  moodScore,
  tasksDone,
  journalEntries,
}: MetricCardsProps) {
  const moodPercentage = Math.min(100, moodScore)
  const moodColor =
    moodScore >= 7 ? 'text-green-500' : moodScore >= 4 ? 'text-yellow-500' : 'text-red-500'

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card className="border-0 bg-white hover:shadow-lg transition-shadow">
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Mood Score</p>
              <div className="flex items-baseline gap-2">
                <span className={`text-3xl font-bold ${moodColor}`}>{moodScore}</span>
                <span className="text-sm text-muted-foreground">/10</span>
              </div>
            </div>
            <Heart className={`w-5 h-5 ${moodColor} fill-current`} />
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all"
              style={{ width: `${moodPercentage}%` }}
            />
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 bg-white hover:shadow-lg transition-shadow">
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Tasks Done</p>
              <p className="text-3xl font-bold text-foreground">{tasksDone}</p>
            </div>
            <CheckCircle className="w-5 h-5 text-accent" />
          </div>
          <p className="text-xs text-muted-foreground">Completed today</p>
        </CardContent>
      </Card>

      <Card className="border-0 bg-white hover:shadow-lg transition-shadow">
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Journal</p>
              <p className="text-3xl font-bold text-foreground">{journalEntries}</p>
            </div>
            <BookOpen className="w-5 h-5 text-secondary" />
          </div>
          <p className="text-xs text-muted-foreground">Entries this week</p>
        </CardContent>
      </Card>
    </div>
  )
}
