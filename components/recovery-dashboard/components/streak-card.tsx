'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Flame } from 'lucide-react'

interface StreakCardProps {
  days: number
}

export function StreakCard({ days }: StreakCardProps) {
  return (
    <Card className="overflow-hidden border-0 bg-gradient-to-br from-primary/10 to-accent/10">
      <CardContent className="p-8 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Flame className="w-6 h-6 text-primary fill-primary" />
          <span className="text-sm font-medium text-muted-foreground">Days Sober</span>
        </div>
        <div className="text-6xl font-bold text-primary mb-3">{days}</div>
        <p className="text-sm text-muted-foreground">
          {days === 1 ? 'One day at a time' : 'Keep going strong'}
        </p>
      </CardContent>
    </Card>
  )
}
