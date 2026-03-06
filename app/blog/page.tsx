import HeroSection from "@/components/HeroSection";
import BlogGrid from "@/components/BlogGrid";
import CTABand from "@/components/CTABand";

export default function BlogPage() {
  return (
    <main className="flex flex-col">
      <HeroSection
        headline="Wellness notes: breath, movement, and recovery"
        subheadline="Practical guidance from our instructors—simple routines you can use between classes."
        primaryCta={{ label: "Browse Articles", href: "/blog#posts" }}
        secondaryCta={{ label: "Try a Class", href: "/schedule" }}
        content={{
          topics: ["Stress regulation", "Mobility", "Sleep support", "Beginner yoga"],
          imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_675,g_auto/v1/site-images/corporate/default.jpg",
        }}
      />

      <BlogGrid
        headline="Latest posts"
        subheadline="Short reads with actionable takeaways."
        primaryCta={{ label: "Join Membership", href: "/membership" }}
        secondaryCta={{ label: "Contact", href: "/contact" }}
        content={{
          posts: [
            {
              slug: "3-breathwork-drills-for-a-busy-day",
              title: "3 breathwork drills for a busy day (under 5 minutes)",
              excerpt:
                "Quick practices to downshift stress, reset focus, and feel more grounded—no special equipment needed.",
              author: "Jordan Alvarez",
              date: "2026-02-10",
              category: "Breathwork",
              readTime: "5 min",
              imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_800,h_800,g_auto/v1/site-images/corporate/default.jpg",
            },
            {
              slug: "beginner-yoga-what-to-expect-first-class",
              title: "Beginner yoga: what to expect in your first class",
              excerpt:
                "From what to wear to how to use props—here’s how to feel confident walking into the studio.",
              author: "Maya Chen",
              date: "2026-01-22",
              category: "Beginners",
              readTime: "6 min",
              imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1000,h_750,g_auto/v1/site-images/corporate/default.jpg",
            },
            {
              slug: "evening-routine-for-better-sleep-yin",
              title: "A 10-minute evening routine for better sleep (yin-inspired)",
              excerpt:
                "A simple sequence to release hips and lower back tension and signal your body it’s time to rest.",
              author: "Aisha Patel",
              date: "2025-12-18",
              category: "Recovery",
              readTime: "7 min",
              imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1000,h_750,g_auto/v1/site-images/corporate/default.jpg",
            },
            {
              slug: "desk-posture-mobility-mini-breaks",
              title: "Desk posture mini-breaks: 4 mobility moves between meetings",
              excerpt:
                "Open your chest, wake up hips, and reduce stiffness with quick, joint-friendly movement snacks.",
              author: "Maya Chen",
              date: "2025-11-30",
              category: "Mobility",
              readTime: "6 min",
              imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_675,g_auto/v1/site-images/corporate/default.jpg",
            },
          ],
        }}
      />

      <CTABand
        headline="Want a weekly wellness note?"
        subheadline="One email per week with a short routine and upcoming workshops—no spam."
        primaryCta={{ label: "Subscribe via Contact Form", href: "/contact#contact-form" }}
        secondaryCta={{ label: "See Schedule", href: "/schedule" }}
        content={{ promise: "We’ll never sell your email. Unsubscribe anytime." }}
      />
    </main>
  );
}
