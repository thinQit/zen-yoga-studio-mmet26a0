"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface ClassItem {
  time: string
  title: string
  level: string
  intensity: string
}

interface ScheduleTableProps {
  heading?: string
  schedule?: Record<string, ClassItem[]>
  className?: string
}

export default function ScheduleTable({
  heading = "Weekly class schedule",
  schedule = {
    Monday: [
      { time: "6:30am", title: "Sunrise Flow", level: "All Levels", intensity: "Moderate" },
      { time: "12:00pm", title: "Lunchtime Stretch", level: "Beginner", intensity: "Low" },
      { time: "6:00pm", title: "Core & Balance", level: "Intermediate", intensity: "High" },
    ],
    Tuesday: [
      { time: "7:00am", title: "Vinyasa Flow", level: "All Levels", intensity: "Moderate" },
      { time: "5:30pm", title: "Community Flow", level: "All Levels", intensity: "Moderate" },
      { time: "7:00pm", title: "Evening Unwind", level: "Beginner", intensity: "Low" },
    ],
    Wednesday: [
      { time: "6:30am", title: "Sunrise Flow", level: "All Levels", intensity: "Moderate" },
      { time: "12:00pm", title: "Restorative Reset", level: "All Levels", intensity: "Low" },
      { time: "6:00pm", title: "Strength & Sculpt", level: "Advanced", intensity: "High" },
    ],
    Thursday: [
      { time: "7:00am", title: "Mobility Lab", level: "All Levels", intensity: "Low" },
      { time: "5:30pm", title: "Core & Balance", level: "Intermediate", intensity: "High" },
      { time: "7:15pm", title: "Yoga Nidra", level: "All Levels", intensity: "Low" },
    ],
    Friday: [
      { time: "6:30am", title: "Sunrise Flow", level: "All Levels", intensity: "Moderate" },
      { time: "12:00pm", title: "Gentle Flow", level: "Beginner", intensity: "Low" },
      { time: "5:00pm", title: "Evening Unwind", level: "All Levels", intensity: "Low" },
    ],
  },
  className = "",
}: Partial<ScheduleTableProps>) {
  const days = Object.keys(schedule)
  const [activeDay, setActiveDay] = useState(days[0] || "Monday")
  const activeClasses = schedule[activeDay] || []

  return (
    <section className={cn("py-20 md:py-28", className)} id="schedule">
      <div className="mx-auto w-full max-w-7xl px-4 md:px-6">
        <div className="space-y-4">
          <h2 className="text-3xl font-semibold text-foreground md:text-4xl">{heading}</h2>
          <div className="flex flex-wrap gap-3">
            {days.map((day) => (
              <button
                key={day}
                onClick={() => setActiveDay(day)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                  activeDay === day
                    ? "border-[#0077B6] bg-[#0077B6] text-white"
                    : "border-border bg-white text-muted-foreground hover:text-foreground"
                )}
              >
                {day}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-10 grid gap-4">
          {activeClasses.map((item) => (
            <div key={item.time + item.title} className="flex flex-col gap-3 rounded-2xl border border-border bg-white p-5 shadow-sm md:flex-row md:items-center md:justify-between">
              <div className="space-y-1">
                <p className="text-sm font-semibold text-[#0077B6]">{item.time}</p>
                <p className="text-lg font-semibold text-foreground">{item.title}</p>
              </div>
              <div className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                <Badge variant="secondary">{item.level}</Badge>
                <Badge variant="outline">{item.intensity}</Badge>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
