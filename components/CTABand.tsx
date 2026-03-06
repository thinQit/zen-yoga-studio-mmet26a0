import Link from "next/link"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface CTABandProps {
  title?: string
  description?: string
  primaryCtaLabel?: string
  primaryCtaHref?: string
  secondaryCtaLabel?: string
  secondaryCtaHref?: string
  className?: string
}

export default function CTABand({
  title = "Ready to book your first class?",
  description = "Talk with our wellness coordinators to find the right class and membership for your lifestyle.",
  primaryCtaLabel = "Schedule a Visit",
  primaryCtaHref = "#contact",
  secondaryCtaLabel = "View Memberships",
  secondaryCtaHref = "#membership",
  className = "",
}: Partial<CTABandProps>) {
  return (
    <section className={cn("bg-[#F0F4F8] py-16", className)}>
      <div className="mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-6 px-4 md:flex-row md:items-center md:px-6">
        <div className="max-w-2xl space-y-3">
          <h3 className="text-2xl font-semibold text-foreground md:text-3xl">{title}</h3>
          <p className="text-muted-foreground">{description}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button className="rounded-xl px-6 py-3 font-semibold" asChild>
            <Link href={primaryCtaHref}>{primaryCtaLabel}</Link>
          </Button>
          <Button variant="outline" className="rounded-xl px-6 py-3 font-semibold" asChild>
            <Link href={secondaryCtaHref}>{secondaryCtaLabel}</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
