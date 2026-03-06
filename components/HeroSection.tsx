import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface HeroSectionProps {
  title?: string
  subtitle?: string
  primaryCtaLabel?: string
  primaryCtaHref?: string
  secondaryCtaLabel?: string
  secondaryCtaHref?: string
  imageSrc?: string
  stats?: { label: string; value: string }[]
  className?: string
}

export default function HeroSection({
  title = "Recenter your body and mind with expert-led yoga and wellness",
  subtitle = "CalmFlow Studio offers mindful movement, restorative therapies, and a welcoming community built on balance and breath.",
  primaryCtaLabel = "View Schedule",
  primaryCtaHref = "#schedule",
  secondaryCtaLabel = "Meet Our Instructors",
  secondaryCtaHref = "#instructors",
  imageSrc = "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_675,g_auto/v1/site-images/corporate/default.jpg",
  stats = [
    { label: "Weekly Classes", value: "40+" },
    { label: "Certified Instructors", value: "12" },
    { label: "Member Satisfaction", value: "98%" },
  ],
  className = "",
}: Partial<HeroSectionProps>) {
  return (
    <section className={cn("relative overflow-hidden bg-gradient-to-br from-[#E0F7FA] via-white to-[#F0F4F8] py-20 md:py-28", className)}>
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 md:grid-cols-2 md:px-6">
        <div className="space-y-6">
          <span className="inline-flex items-center rounded-full bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-[#0077B6] shadow-sm">
            Mindful movement • Wellness • Community
          </span>
          <h1 className="text-3xl font-semibold leading-tight text-foreground md:text-5xl">{title}</h1>
          <p className="text-base text-muted-foreground md:text-lg">{subtitle}</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button className="rounded-xl px-6 py-3 font-semibold" asChild>
              <Link href={primaryCtaHref}>{primaryCtaLabel}</Link>
            </Button>
            <Button variant="outline" className="rounded-xl px-6 py-3 font-semibold" asChild>
              <Link href={secondaryCtaHref}>{secondaryCtaLabel}</Link>
            </Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-border bg-white/70 p-4 text-center shadow-sm">
                <p className="text-2xl font-semibold text-[#0077B6]">{stat.value}</p>
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-[#48CAE4]/30 blur-2xl" />
          <div className="absolute -bottom-8 -right-8 h-28 w-28 rounded-full bg-[#0077B6]/20 blur-2xl" />
          <Image
            src={imageSrc}
            alt="Yoga studio hero"
            width={1600}
            height={900}
            className="relative h-auto w-full rounded-3xl object-cover shadow-xl"
          />
        </div>
      </div>
    </section>
  )
}
