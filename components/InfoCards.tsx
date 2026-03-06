import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { HeartPulse, Leaf, Sparkles } from "lucide-react"

interface InfoCard {
  title: string
  description: string
  badge?: string
  icon?: string
}

interface InfoCardsProps {
  heading?: string
  cards?: InfoCard[]
  className?: string
}

const iconMap: Record<string, React.ElementType> = {
  HeartPulse,
  Leaf,
  Sparkles,
}

function IconRenderer({ name }: { name: string }) {
  const Icon = iconMap[name] || Sparkles
  return <Icon className="h-5 w-5 text-[#0077B6]" aria-hidden="true" />
}

export default function InfoCards({
  heading = "Wellness support beyond the mat",
  cards = [
    {
      title: "Wellness stipend friendly",
      description: "We provide receipts for HSA/FSA and corporate wellness reimbursements.",
      badge: "Insurance",
      icon: "HeartPulse",
    },
    {
      title: "Mindful perks",
      description: "Members receive complimentary meditation recordings and seasonal workshops.",
      badge: "Offers",
      icon: "Sparkles",
    },
    {
      title: "Holistic benefits",
      description: "Improve sleep, reduce stress, and build sustainable movement habits.",
      badge: "Benefits",
      icon: "Leaf",
    },
  ],
  className = "",
}: Partial<InfoCardsProps>) {
  return (
    <section className={cn("py-20 md:py-28", className)} id="insurance">
      <div className="mx-auto w-full max-w-7xl px-4 md:px-6">
        <h2 className="text-2xl font-semibold text-foreground md:text-3xl">{heading}</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {cards.map((card) => (
            <Card key={card.title} className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
              <div className="flex items-center justify-between">
                {card.icon ? <IconRenderer name={card.icon} /> : null}
                {card.badge ? <Badge variant="secondary">{card.badge}</Badge> : null}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">{card.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{card.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
