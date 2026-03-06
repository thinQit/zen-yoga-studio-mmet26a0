import HeroSection from "@/components/HeroSection";
import FeaturesGrid from "@/components/FeaturesGrid";
import CTABand from "@/components/CTABand";

export default function TermsPage() {
  return (
    <main className="flex flex-col">
      <HeroSection
        headline="Terms of Service"
        subheadline="Studio policies and website terms."
        primaryCta={{ label: "Contact Us", href: "/contact" }}
        secondaryCta={{ label: "Back to Home", href: "/" }}
        content={{ effectiveDate: "2026-01-01", imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_675,g_auto/v1/site-images/corporate/default.jpg" }}
      />

      <FeaturesGrid
        headline="Studio policies (summary)"
        subheadline="Clear expectations for a calm, safe space."
        features={[
          {
            icon: "Clock",
            title: "Late arrival",
            description:
              "Doors lock at class start time. No entry after 5 minutes to maintain a calm environment.",
          },
          {
            icon: "HeartPulse",
            title: "Health & safety",
            description:
              "Practice within your limits and inform instructors of injuries. Stop if you feel pain, dizziness, or discomfort.",
          },
          {
            icon: "CalendarX",
            title: "Membership cancellation",
            description:
              "Cancel anytime with 7 days’ notice before your next billing date. One pause per year up to 30 days.",
          },
        ]}
      />

      <CTABand
        headline="Please practice with care"
        subheadline="Yoga and wellness services are not medical care and do not replace professional medical advice."
        primaryCta={{ label: "Ask a Question", href: "/contact" }}
        secondaryCta={{ label: "View Schedule", href: "/schedule" }}
        content={{ note: "We’re committed to a respectful, supportive studio culture." }}
      />
    </main>
  );
}
