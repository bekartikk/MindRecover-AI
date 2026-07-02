'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Textarea } from '@/components/ui/textarea'
import { Slider } from '@/components/ui/slider'
import { Label } from '@/components/ui/label'
import { Plus } from 'lucide-react'

export function QuickLogDialog() {
  const [open, setOpen] = useState(false)
  const [mood, setMood] = useState([5])
  const [note, setNote] = useState('')

  const handleSubmit = () => {
    console.log('Log submitted:', { mood: mood[0], note })
    setMood([5])
    setNote('')
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2 bg-primary hover:bg-primary/90 text-white">
          <Plus className="w-4 h-4" />
          Quick Log
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md bg-white border-0">
        <DialogHeader>
          <DialogTitle className="text-foreground">Log Your Moment</DialogTitle>
          <DialogDescription>Quick check-in on your mood and thoughts</DialogDescription>
        </DialogHeader>
        <div className="space-y-6 py-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="mood" className="text-foreground">
                How are you feeling?
              </Label>
              <span className="text-lg font-semibold text-primary">{mood[0]}/10</span>
            </div>
            <Slider
              id="mood"
              min={1}
              max={10}
              step={1}
              value={mood}
              onValueChange={setMood}
              className="w-full"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="note" className="text-foreground">
              Add a note
            </Label>
            <Textarea
              id="note"
              placeholder="What's on your mind?"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="min-h-[100px] resize-none border-border bg-white text-foreground placeholder:text-muted-foreground"
            />
          </div>
        </div>

        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => setOpen(false)}
            className="flex-1 border-border text-foreground hover:bg-muted"
          >
            Cancel
          </Button>
          <Button onClick={handleSubmit} className="flex-1 bg-primary hover:bg-primary/90 text-white">
            Save Log
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
