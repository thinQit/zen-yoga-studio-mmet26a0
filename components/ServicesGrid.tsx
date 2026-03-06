import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Calendar, HeartPulse, Sparkles, Sun, Users, Activity, Wind } from 'lucide-react'

interface ServiceItem {
  title: string
  description: string
  duration: string
  intensity: string
  icon: string
}

interface ServicesGridProps {
  heading?: string
  subheading?: string
  services?: ServiceItem[]
  className?: string
}

const iconMap: Record<string, React.ElementType> = { Activity, Wind, 
  Calendar,
  HeartPulse,
  Sparkles,
  Sun,
  Users,
}

function IconRenderer({ name }: { name: string }) {
  const Icon = iconMap[name] || Sparkles
  return <Icon className="h-6 w-6 text-[#0077B6]" aria-hidden="true" />
}

export default function ServicesGrid({
  heading = "Classes designed for every body",
  subheading = "From gentle flow to strength-building vinyasa, explore classes that fit your pace and goals.",
  services = [
    {
      title: "Sunrise Flow",
      description: "Energizing vinyasa sequence to start your day centered.",
      duration: "45 min",
      intensity: "Moderate",
      icon: "Sun",
    },
    {
      title: "Restorative Reset",
      description: "Slow, supported poses with breathwork and aromatherapy.",
      duration: "60 min",
      intensity: "Low",
      icon: "HeartPulse",
    },
    {
      title: "Core & Balance",
      description: "Strengthen your core while improving stability and posture.",
      duration: "50 min",
      intensity: "High",
      icon: "Sparkles",
    },
    {
      title: "Community Flow",
      description: "All-levels class with mindful coaching and adjustments.",
      duration: "55 min",
      intensity: "Moderate",
      icon: "Users",
    },
    {
      title: "Lunchtime Stretch",
      description: "Short sequence perfect for desk recovery and mobility.",
      duration: "30 min",
      intensity: "Low",
      icon: "Calendar",
    },
    {
      title: "Evening Unwind",
      description: "Gentle flow with meditation to end the day grounded.",
      duration: "45 min",
      intensity: "Low",
      icon: "HeartPulse",
    },
  ],
  className = "",
}: Partial<ServicesGridProps>) {
  return (
    <section className={cn("py-20 md:py-28", className)} id="classes">
      <div className="mx-auto w-full max-w-7xl px-4 md:px-6">
        <div className="max-w-2xl space-y-4">
          <h2 className="text-3xl font-semibold text-foreground md:text-4xl">{heading}</h2>
          <p className="text-muted-foreground">{subheading}</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.title} className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
              <div className="flex items-center justify-between">
                <IconRenderer name={service.icon} />
                <Badge variant="secondary">{service.duration}</Badge>
              </div>
              <h3 className="mt-4 text-xl font-semibold text-foreground">{service.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{service.description}</p>
              <div className="mt-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#0077B6]">
                <span>Intensity</span>
                <Badge variant="outline">{service.intensity}</Badge>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
