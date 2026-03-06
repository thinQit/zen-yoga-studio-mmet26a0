import HeroSection from "@/components/HeroSection";
import InfoCards from "@/components/InfoCards";
import CTABand from "@/components/CTABand";

export default function ClassesPage() {
  return (
    <main className="flex flex-col">
      <HeroSection
        headline="Find the class that fits your body and your day"
        subheadline="From energizing flow to deep recovery, each class includes options and prop-friendly setups."
        primaryCta={{ label: "View Schedule", href: "/schedule" }}
        secondaryCta={{ label: "Membership Plans", href: "/membership" }}
        content={{
          quickFilters: [
            "Beginner-friendly",
            "Low intensity",
            "Strength",
            "Recovery",
            "Breathwork",
          ],
          imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_675,g_auto/v1/site-images/corporate/default.jpg",
        }}
      />

      <InfoCards
        headline="Class formats"
        subheadline="Clear descriptions so you know what you’re walking into."
        primaryCta={{ label: "Try the Week Pass", href: "/membership" }}
        secondaryCta={{ label: "Ask a Question", href: "/contact" }}
        content={{
          cards: [
            {
              title: "Foundations Flow",
              description:
                "Beginner-friendly • 60 min. Learn key poses, breathing, and transitions with extra time for setup and questions.",
              details: ["Slower pace", "Alignment cues", "Prop options"],
              goodFor: ["New students", "Returning after time off"],
            },
            {
              title: "Vinyasa Flow",
              description:
                "All levels • 60 min. Dynamic sequences that build heat and strength while improving mobility and balance.",
              details: ["Standing sequences", "Core work", "Optional arm balances"],
              goodFor: ["Strength + stamina", "Mood boost"],
            },
            {
              title: "Gentle Yoga",
              description:
                "Beginner-friendly • 60 min. Supportive movement and longer holds to release tension and calm the nervous system.",
              details: ["Chair/prop options", "Breath-led pacing", "Relaxation at the end"],
              goodFor: ["Stress relief", "Tight hips/low back"],
            },
            {
              title: "Yin + Sound",
              description:
                "All levels • 75 min. Deep stretches held for 2–5 minutes paired with crystal bowls for a restorative reset.",
              details: ["Bolsters + blankets", "Quiet room", "Sound bath finale"],
              goodFor: ["Recovery", "Better sleep"],
            },
            {
              title: "Breathwork Lab",
              description:
                "All levels • 45 min. Guided breath practices to improve stress tolerance, focus, and calm.",
              details: ["Breath mechanics", "Guided practice", "Integration time"],
              goodFor: ["Anxiety support", "Mental clarity"],
            },
            {
              title: "Mobility & Core",
              description:
                "All levels • 50 min. Functional mobility and core stability for posture, back support, and athletic resilience.",
              details: ["Controlled drills", "Core sets", "Stretch finish"],
              goodFor: ["Desk posture", "Cross-training"],
            },
          ],
        }}
      />

      <CTABand
        headline="Get a personalized starting plan"
        subheadline="Tell us your goals and we’ll recommend 2–3 classes per week to start."
        primaryCta={{ label: "Message the Studio", href: "/contact#contact-form" }}
        secondaryCta={{ label: "Meet Instructors", href: "/instructors" }}
        content={{
          prompts: [
            "What time of day do you prefer?",
            "Any injuries or movement limitations?",
            "Are you looking for strength, stress relief, or both?",
          ],
        }}
      />
    </main>
  );
}
