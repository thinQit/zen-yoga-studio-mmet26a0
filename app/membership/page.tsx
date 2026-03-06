import HeroSection from "@/components/HeroSection";
import PricingTiers from "@/components/PricingTiers";
import InfoCards from "@/components/InfoCards";
import CTABand from "@/components/CTABand";

export default function MembershipPage() {
  return (
    <main className="flex flex-col">
      <HeroSection
        headline="Membership plans that make consistency easy"
        subheadline="Drop in when you want, or go unlimited for the best value. No long-term contracts—just supportive practice."
        primaryCta={{ label: "Start with Week Pass ($29)", href: "/contact#contact-form" }}
        secondaryCta={{ label: "View Schedule", href: "/schedule" }}
        content={{
          valueProps: [
            "Unlimited plans include one guest pass per month",
            "Discounts on Recovery Lounge add-ons",
            "Priority access to limited-capacity sessions",
          ],
          imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_675,g_auto/v1/site-images/corporate/default.jpg",
        }}
      />

      <PricingTiers
        headline="Choose your plan"
        subheadline="Simple pricing with options for every schedule."
        primaryCta={{ label: "Contact to Purchase", href: "/contact#contact-form" }}
        secondaryCta={{ label: "Questions? Read FAQ", href: "/#faq" }}
        content={{
          tiers: [
            {
              name: "Drop-In",
              price: "$22",
              billing: "per class",
              description: "Perfect for occasional visits or travelers.",
              features: ["Any regular class", "Mat rental available ($3)", "Walk-in if space allows"],
              ctaLabel: "Buy Drop-In",
              ctaHref: "/contact#contact-form",
              highlighted: false,
            },
            {
              name: "5-Class Pack",
              price: "$95",
              billing: "one-time",
              description: "Flexible option for 1–2 classes per week.",
              features: ["Valid for 3 months", "Shareable with a friend", "Works for all regular classes"],
              ctaLabel: "Buy 5-Pack",
              ctaHref: "/contact#contact-form",
              highlighted: false,
            },
            {
              name: "Unlimited",
              price: "$139",
              billing: "per month",
              description: "Best value for consistent practice and faster progress.",
              features: ["Unlimited regular classes", "1 guest pass/month", "10% off Recovery Lounge add-ons"],
              ctaLabel: "Go Unlimited",
              ctaHref: "/contact#contact-form",
              highlighted: true,
            },
            {
              name: "Unlimited + Recovery",
              price: "$169",
              billing: "per month",
              description: "For deep recovery and stress relief—our most supportive plan.",
              features: [
                "Unlimited regular classes",
                "2 Recovery Lounge add-ons/month",
                "Priority booking for Yin + Sound",
              ],
              ctaLabel: "Choose Recovery",
              ctaHref: "/contact#contact-form",
              highlighted: false,
            },
          ],
          finePrint:
            "Purchases handled via studio invoice link. Memberships renew monthly; cancel anytime with 7 days’ notice.",
        }}
      />

      <InfoCards
        headline="New student offers"
        subheadline="Try the studio with low-commitment options designed to help you build a routine."
        primaryCta={{ label: "Start Week Pass", href: "/contact#contact-form" }}
        secondaryCta={{ label: "Meet Instructors", href: "/instructors" }}
        content={{
          cards: [
            {
              title: "First Week Pass",
              description:
                "$29 for 7 consecutive days of unlimited classes. Great for sampling different formats and instructors.",
            },
            {
              title: "New Student 3-Pack",
              description:
                "$39 for 3 classes (valid 14 days). Ideal if you want to start slowly.",
            },
            {
              title: "Bring a Friend",
              description:
                "Members can bring a first-time guest for $10 on Fridays (space permitting).",
            },
          ],
        }}
      />

      <CTABand
        headline="Ready to feel better in your body?"
        subheadline="Start with a plan that fits your schedule—then build consistency with support."
        primaryCta={{ label: "Contact to Get Started", href: "/contact#contact-form" }}
        secondaryCta={{ label: "View Schedule", href: "/schedule" }}
        content={{
          supportingPoints: [
            "Beginner-friendly recommendations",
            "Props provided",
            "Calm, welcoming studio culture",
          ],
        }}
      />
    </main>
  );
}
