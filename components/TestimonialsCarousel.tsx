"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"

interface Testimonial {
  name: string
  title: string
  quote: string
  rating: number
}

interface TestimonialsCarouselProps {
  heading?: string
  summary?: string
  testimonials?: Testimonial[]
  className?: string
}

export default function TestimonialsCarousel({
  heading = "Loved by members across Riverside",
  summary = "4.9 average rating from 320+ reviews",
  testimonials = [
    {
      name: "Elena R.",
      title: "Member for 2 years",
      quote: "The instructors truly listen and adjust every class to how I feel that day. My stress levels are the lowest they have been in years.",
      rating: 5,
    },
    {
      name: "Marcus T.",
      title: "Athlete recovery plan",
      quote: "Restorative Reset helped my mobility and recovery. The studio feels calm and professional, and the schedule is so flexible.",
      rating: 5,
    },
    {
      name: "Priya S.",
      title: "New to yoga",
      quote: "I felt welcomed immediately. The beginner classes are supportive and the community is warm. I look forward to every session.",
      rating: 4,
    },
  ],
  className = "",
}: Partial<TestimonialsCarouselProps>) {
  const [index, setIndex] = useState(0)
  const total = testimonials.length
  const active = testimonials[index] || { name: "", title: "", quote: "", rating: 0 }

  const goPrev = () => setIndex((prev) => (prev - 1 + total) % total)
  const goNext = () => setIndex((prev) => (prev + 1) % total)

  return (
    <section className={cn("bg-[#F0F4F8] py-20 md:py-28", className)} id="testimonials">
      <div className="mx-auto w-full max-w-5xl px-4 md:px-6">
        <div className="text-center">
          <h2 className="text-3xl font-semibold text-foreground md:text-4xl">{heading}</h2>
          <p className="mt-2 text-sm font-semibold uppercase tracking-wide text-[#0077B6]">{summary}</p>
        </div>
        <Card className="mt-10 rounded-2xl border border-border bg-card p-8 shadow-sm">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex-1 space-y-4">
              <div className="flex items-center gap-1 text-[#F4A261]">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className={cn("h-4 w-4", idx < active.rating ? "fill-current" : "opacity-30")} />
                ))}
              </div>
              <p className="text-lg text-foreground">{active.quote}</p>
              <div>
                <p className="font-semibold text-foreground">{active.name}</p>
                <p className="text-sm text-muted-foreground">{active.title}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="icon" onClick={goPrev} aria-label="Previous testimonial">
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" onClick={goNext} aria-label="Next testimonial">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
