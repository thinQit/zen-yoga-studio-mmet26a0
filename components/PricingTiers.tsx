import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Check } from "lucide-react"

interface PricingTier {
  name: string
  price: string
  description: string
  features: string[]
  recommended?: boolean
}

interface PricingTiersProps {
  heading?: string
  subheading?: string
  tiers?: PricingTier[]
  className?: string
}

export default function PricingTiers({
  heading = "Membership plans for every lifestyle",
  subheading = "Flexible options with no long-term contracts. Pause anytime.",
  tiers = [
    {
      name: "Essential",
      price: "$59/mo",
      description: "4 classes per month with member perks.",
      features: ["4 classes monthly", "Studio lounge access", "Member-only workshops"],
    },
    {
      name: "Unlimited",
      price: "$109/mo",
      description: "Unlimited classes and priority booking.",
      features: ["Unlimited classes", "Priority waitlist", "Two guest passes"],
      recommended: true,
    },
    {
      name: "Wellness Plus",
      price: "$149/mo",
      description: "Unlimited classes plus wellness therapies.",
      features: ["Unlimited classes", "Monthly recovery session", "Retail discounts"],
    },
  ],
  className = "",
}: Partial<PricingTiersProps>) {
  return (
    <section className={cn("bg-white py-20 md:py-28", className)} id="membership">
      <div className="mx-auto w-full max-w-7xl px-4 md:px-6">
        <div className="max-w-2xl space-y-4">
          <h2 className="text-3xl font-semibold text-foreground md:text-4xl">{heading}</h2>
          <p className="text-muted-foreground">{subheading}</p>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {tiers.map((tier) => (
            <Card
              key={tier.name}
              className={cn(
                "rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md",
                tier.recommended ? "border-[#0077B6] shadow-md" : ""
              )}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-foreground">{tier.name}</h3>
                {tier.recommended ? <Badge variant="secondary">Recommended</Badge> : null}
              </div>
              <p className="mt-3 text-3xl font-semibold text-[#0077B6]">{tier.price}</p>
              <p className="mt-2 text-sm text-muted-foreground">{tier.description}</p>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#48CAE4]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button className="mt-6 w-full rounded-xl px-6 py-3 font-semibold" asChild>
                <Link href="#contact">Choose {tier.name}</Link>
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
