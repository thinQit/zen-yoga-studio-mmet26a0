import HeroSection from "@/components/HeroSection";
import ContactForm from "@/components/ContactForm";
import MapEmbed from "@/components/MapEmbed";
import CTABand from "@/components/CTABand";

export default function ContactPage() {
  return (
    <main className="flex flex-col">
      <HeroSection
        headline="Contact EarthFlow"
        subheadline="Ask about classes, accessibility, memberships, or private sessions. We’re happy to help."
        primaryCta={{ label: "Send a Message", href: "#contact-form" }}
        secondaryCta={{ label: "Get Directions", href: "#map" }}
        content={{
          responseTime: "Typically within 1 business day",
          contactMethods: [
            { label: "Phone", value: "(503) 555-0148" },
            { label: "Email", value: "hello@earthflowstudio.com" },
          ],
          imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_675,g_auto/v1/site-images/corporate/default.jpg",
        }}
      />

      <ContactForm
        headline="Send a message"
        subheadline="Tell us what you’re looking for and we’ll reply with next steps."
        contactInfo={[
          { icon: "Phone", label: "Phone", value: "(503) 555-0148" },
          { icon: "Mail", label: "Email", value: "hello@earthflowstudio.com" },
        ]}
      />

      <MapEmbed
        headline="Find us"
        subheadline="Easy access by streetcar and bike. Metered parking available nearby."
        primaryCta={{
          label: "Open in Maps",
          href: "https://www.google.com/maps?q=1123+NW+Everett+St,+Portland,+OR+97209",
        }}
        secondaryCta={{ label: "See Schedule", href: "/schedule" }}
        content={{
          address: "1123 NW Everett St, Suite 210, Portland, OR 97209",
          transit: [
            "Portland Streetcar: NW 10th & Northrup (6 min walk)",
            "Bike racks available in building lobby",
          ],
          accessibility: [
            "Elevator access to Suite 210",
            "Restroom is ADA accessible",
            "Please email for fragrance-sensitive seating requests",
          ],
          mapEmbed: {
            provider: "google-maps-embed",
            query: "1123 NW Everett St, Portland, OR 97209",
            height: 420,
          },
        }}
      />

      <CTABand
        headline="Ready to start this week?"
        subheadline="Try the $29 First Week Pass and explore different class styles."
        primaryCta={{ label: "Start Week Pass", href: "/membership" }}
        secondaryCta={{ label: "Browse Classes", href: "/classes" }}
        content={{
          reminder:
            "If you’re brand new, we recommend Gentle Yoga or Foundations Flow for your first visit.",
        }}
      />
    </main>
  );
}
