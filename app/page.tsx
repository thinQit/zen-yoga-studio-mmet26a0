import HeroSection from "@/components/HeroSection";
import ServicesGrid from "@/components/ServicesGrid";
import CTABand from "@/components/CTABand";
import TeamProfiles from "@/components/TeamProfiles";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import InfoCards from "@/components/InfoCards";
import FAQAccordion from "@/components/FAQAccordion";
import ContactSplit from "@/components/ContactSplit";

export default function HomePage() {
  return (
    <main className="flex flex-col">
      <HeroSection
        headline="A calmer, stronger you—one class at a time"
        subheadline="EarthFlow is a modern yoga and wellness studio in Portland offering yoga, breathwork, and recovery sessions designed for real bodies and real schedules."
        primaryCta={{ label: "View Class Schedule", href: "/schedule" }}
        secondaryCta={{ label: "Try a First Week Pass ($29)", href: "/membership" }}
        content={{
          highlights: [
            { label: "Small class sizes", value: "Max 18 students" },
            { label: "All levels welcome", value: "Beginner-friendly" },
            { label: "Studio hours", value: "6:00am–8:30pm" },
          ],
          trustBadges: [
            "Trauma-informed teaching",
            "CPR/AED certified staff",
            "Clean air: MERV-13 filtration",
          ],
          backgroundVisual: {
            style: "soft gradient with botanical silhouette",
            colors: ["#2A9D8F", "#48CAE4", "#F7FAFC"],
          },
          imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_675,g_auto/v1/site-images/corporate/default.jpg",
        }}
      />

      <ServicesGrid
        headline="Classes & wellness services that meet you where you are"
        subheadline="Choose energizing flow, deep recovery, or mindful breathwork—each session includes clear cues, options, and a calm studio environment."
        primaryCta={{ label: "Explore All Classes", href: "/classes" }}
        secondaryCta={{ label: "Meet the Instructors", href: "/instructors" }}
        content={{
          services: [
            {
              title: "Vinyasa Flow",
              description:
                "Breath-led movement to build strength, mobility, and focus. Options offered for every level.",
              duration: "60 min",
              intensity: "Moderate",
              icon: "Activity",
            },
            {
              title: "Gentle Yoga",
              description:
                "Slow-paced class emphasizing joint-friendly movement, balance, and nervous system downshift.",
              duration: "60 min",
              intensity: "Low",
              icon: "Heart",
            },
            {
              title: "Yin + Sound",
              description:
                "Long holds to release tension paired with crystal bowls for deep relaxation.",
              duration: "75 min",
              intensity: "Low",
              icon: "Waves",
            },
            {
              title: "Breathwork Lab",
              description:
                "Guided breathing practices for stress relief, clarity, and resilience—no experience needed.",
              duration: "45 min",
              intensity: "Low–Moderate",
              icon: "Wind",
            },
            {
              title: "Mobility & Core",
              description:
                "Functional mobility drills and core stability to support posture and everyday movement.",
              duration: "50 min",
              intensity: "Moderate",
              icon: "Dumbbell",
            },
            {
              title: "Recovery Lounge",
              description:
                "Add-on: guided stretching + compression boots (Normatec-style) after select evening classes.",
              duration: "20 min add-on",
              intensity: "Low",
              icon: "Sparkles",
            },
          ],
          note: "New to yoga? Start with Gentle Yoga or Foundations Flow—arrive 10 minutes early and we’ll help you get set up.",
        }}
      />

      <CTABand
        headline="Not sure where to start? Book a 15-minute studio consult"
        subheadline="Chat with a lead instructor about goals, injuries, and the best class path. Free and pressure-free."
        primaryCta={{ label: "Request a Consult", href: "/contact#contact-form" }}
        secondaryCta={{ label: "See Membership Options", href: "/membership" }}
        content={{
          details: [
            "Available Tue–Thu 12:00–2:00pm and Sat 10:00–12:00pm",
            "We’ll recommend a weekly plan and modifications if needed",
            "Great for beginners, postpartum return, or desk-related tightness",
          ],
        }}
      />

      <TeamProfiles
        headline="Instructors who teach with care, clarity, and calm"
        subheadline="Our team blends modern anatomy with mindful tradition—so you feel supported, not pushed."
        primaryCta={{ label: "View All Instructors", href: "/instructors" }}
        secondaryCta={{ label: "See Today’s Classes", href: "/schedule" }}
        content={{
          profiles: [
            {
              name: "Maya Chen",
              role: "Studio Director • E-RYT 500",
              bio: "Maya teaches strength-forward vinyasa with precise alignment and accessible progressions. Her classes are upbeat, grounded, and welcoming.",
              specialties: ["Vinyasa", "Mobility", "Shoulder & hip stability"],
              credentials: ["E-RYT 500", "Trauma-informed yoga training", "CPR/AED"],
              signatureClass: "Flow + Core (Fri 6:00pm)",
              photoAlt: "Instructor Maya Chen smiling in a bright yoga studio",
              imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1000,h_750,g_auto/v1/site-images/corporate/default.jpg",
            },
            {
              name: "Jordan Alvarez",
              role: "Breathwork Facilitator • RYT 200",
              bio: "Jordan focuses on breath mechanics and stress regulation. Expect science-backed guidance and a calm, supportive pace.",
              specialties: ["Breathwork", "Meditation", "Stress relief"],
              credentials: [
                "RYT 200",
                "Breathwork certification (Oxygen Advantage-inspired)",
              ],
              signatureClass: "Breathwork Lab (Wed 7:15pm)",
              photoAlt: "Instructor Jordan Alvarez guiding a seated breathwork session",
              imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1000,h_750,g_auto/v1/site-images/corporate/default.jpg",
            },
            {
              name: "Aisha Patel",
              role: "Yin & Recovery • RYT 300",
              bio: "Aisha’s yin classes are deeply restorative with thoughtful props and sound. Ideal for athletes, desk workers, and anyone needing a reset.",
              specialties: ["Yin", "Restorative", "Sound baths"],
              credentials: ["RYT 300", "Sound practitioner training"],
              signatureClass: "Yin + Sound (Sun 5:00pm)",
              photoAlt: "Instructor Aisha Patel preparing props for a yin yoga class",
              imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_800,h_800,g_auto/v1/site-images/corporate/default.jpg",
            },
          ],
        }}
      />

      <TestimonialsCarousel
        headline="What members say after a few weeks at EarthFlow"
        subheadline="Real stories from people who wanted less stress, better mobility, and a studio that feels safe and welcoming."
        primaryCta={{ label: "Join the Studio", href: "/membership" }}
        secondaryCta={{ label: "Read the Blog", href: "/blog" }}
        content={{
          items: [
            {
              quote:
                "I came in with tight hips and a busy mind. The Gentle Yoga classes helped me sleep better within two weeks.",
              name: "Erin W.",
              detail: "Member since 2024",
              imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1000,h_750,g_auto/v1/site-images/corporate/default.jpg",
            },
            {
              quote:
                "The cues are so clear and non-judgmental. I finally feel like yoga is for my body, not someone else’s.",
              name: "Marcus L.",
              detail: "First Week Pass → Unlimited",
              imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1000,h_750,g_auto/v1/site-images/corporate/default.jpg",
            },
            {
              quote:
                "Breathwork Lab is my weekly reset. I leave feeling calm, focused, and lighter.",
              name: "Sofia R.",
              detail: "Breathwork regular",
              imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_800,h_800,g_auto/v1/site-images/corporate/default.jpg",
            },
          ],
          ratingSummary: { rating: "4.9/5", basedOn: "120+ member check-ins" },
        }}
      />

      <InfoCards
        headline="Wellness benefits & flexible payment options"
        subheadline="We’re a yoga studio (not a medical clinic), but many members use wellness stipends or HSA/FSA for eligible services depending on their plan."
        primaryCta={{ label: "View Membership Plans", href: "/membership" }}
        secondaryCta={{ label: "Ask About Eligibility", href: "/contact" }}
        content={{
          cards: [
            {
              title: "HSA/FSA (plan-dependent)",
              description:
                "Some plans may reimburse yoga for specific conditions with a Letter of Medical Necessity. Check with your provider.",
            },
            {
              title: "Employer wellness stipends",
              description:
                "We provide receipts for monthly memberships and class packs for reimbursement programs.",
            },
            {
              title: "Student & teacher discounts",
              description:
                "10% off recurring memberships with valid ID. Email us to apply.",
            },
          ],
          finePrint:
            "EarthFlow does not provide medical advice. Always consult a qualified healthcare professional for injuries or health concerns.",
        }}
      />

      <FAQAccordion
        headline="FAQ"
        subheadline="Everything you need to know before your first class."
        items={[
          {
            question: "Do I need to be flexible to start?",
            answer:
              "No. Flexibility is not a prerequisite. We offer options and props (blocks, straps, bolsters) so you can practice safely at your current range of motion.",
          },
          {
            question: "What should I bring?",
            answer:
              "Bring a water bottle and comfortable clothes. Mats are available to rent for $3, or you can bring your own. We provide towels and props.",
          },
          {
            question: "How early should I arrive?",
            answer:
              "Arrive 10 minutes early for your first visit to get oriented. Doors lock at class start time to keep the room calm.",
          },
          {
            question: "Is the studio beginner-friendly?",
            answer:
              "Yes. Start with Gentle Yoga or Foundations Flow. Let your instructor know about injuries or concerns before class.",
          },
          {
            question: "Can I pause or cancel a membership?",
            answer:
              "Yes. You can pause once per year for up to 30 days. Cancel anytime with 7 days’ notice before your next billing date.",
          },
        ]}
      />

      <ContactSplit
        headline="Visit the studio in the heart of the Pearl District"
        subheadline="Questions about classes, memberships, or accessibility? Send a message—we typically reply within 1 business day."
        primaryCta={{ label: "Send a Message", href: "/contact#contact-form" }}
        secondaryCta={{ label: "Get Directions", href: "/contact#map" }}
        content={{
          address: {
            name: "EarthFlow Yoga & Wellness",
            street: "1123 NW Everett St, Suite 210",
            cityStateZip: "Portland, OR 97209",
          },
          hours: [
            { days: "Mon–Fri", hours: "6:00am–8:30pm" },
            { days: "Sat", hours: "8:00am–2:00pm" },
            { days: "Sun", hours: "9:00am–7:00pm" },
          ],
          contactMethods: [
            { label: "Phone", value: "(503) 555-0148" },
            { label: "Email", value: "hello@earthflowstudio.com" },
          ],
          map: {
            provider: "google-maps-embed",
            query: "1123 NW Everett St, Portland, OR 97209",
            embedHint:
              "Use an iframe embed with referrerPolicy='no-referrer-when-downgrade' and loading='lazy'.",
          },
        }}
      />
    </main>
  );
}
