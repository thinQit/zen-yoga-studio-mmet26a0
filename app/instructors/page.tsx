import HeroSection from "@/components/HeroSection";
import TeamGrid from "@/components/TeamGrid";
import CTABand from "@/components/CTABand";

export default function InstructorsPage() {
  return (
    <main className="flex flex-col">
      <HeroSection
        headline="Meet your instructors"
        subheadline="Experienced, approachable teachers who prioritize safety, clarity, and a calm studio vibe."
        primaryCta={{ label: "See Schedule", href: "/schedule" }}
        secondaryCta={{ label: "Membership Plans", href: "/membership" }}
        content={{
          teamValues: [
            "Clear cues and modifications",
            "Consent-based hands-on assists (opt-in)",
            "Inclusive language and welcoming environment",
          ],
          imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_675,g_auto/v1/site-images/corporate/default.jpg",
        }}
      />

      <TeamGrid
        headline="Our team"
        subheadline="Each instructor has a unique style—find the one that fits your goals."
        members={[
          {
            name: "Maya Chen",
            title: "Studio Director • E-RYT 500",
            imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1000,h_750,g_auto/v1/site-images/corporate/default.jpg",
            bio: "Strength-forward vinyasa with anatomy-first cues and a warm, motivating tone.",
          },
          {
            name: "Jordan Alvarez",
            title: "Breathwork Facilitator • RYT 200",
            imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1000,h_750,g_auto/v1/site-images/corporate/default.jpg",
            bio: "Breath mechanics and nervous system regulation with a grounded, science-informed approach.",
          },
          {
            name: "Aisha Patel",
            title: "Yin & Recovery • RYT 300",
            imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_800,h_800,g_auto/v1/site-images/corporate/default.jpg",
            bio: "Restorative yin with thoughtful props and sound to support deep recovery and better sleep.",
          },
          {
            name: "Samira Brooks",
            title: "Flow Instructor • RYT 200",
            imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_675,g_auto/v1/site-images/corporate/default.jpg",
            bio: "Creative sequences with clear progressions—expect a steady build and a strong finish.",
          },
        ]}
      />

      <CTABand
        headline="Want help choosing a first class?"
        subheadline="Tell us your goals and we’ll point you to the best class and instructor match."
        primaryCta={{ label: "Message Us", href: "/contact#contact-form" }}
        secondaryCta={{ label: "View Classes", href: "/classes" }}
        content={{
          suggestedIntakes: [
            "Beginner: Foundations Flow or Gentle Yoga",
            "Recovery: Yin + Sound or Gentle Yoga",
            "Strength: Vinyasa Flow or Mobility & Core",
          ],
        }}
      />
    </main>
  );
}
