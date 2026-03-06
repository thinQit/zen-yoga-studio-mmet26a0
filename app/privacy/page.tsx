import HeroSection from "@/components/HeroSection";
import FeaturesGrid from "@/components/FeaturesGrid";
import CTABand from "@/components/CTABand";

export default function PrivacyPage() {
  return (
    <main className="flex flex-col">
      <HeroSection
        headline="Privacy Policy"
        subheadline="How we collect, use, and protect your information."
        primaryCta={{ label: "Contact Us", href: "/contact" }}
        secondaryCta={{ label: "Back to Home", href: "/" }}
        content={{ effectiveDate: "2026-01-01", imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_675,g_auto/v1/site-images/corporate/default.jpg" }}
      />

      <FeaturesGrid
        headline="Our privacy commitments"
        subheadline="We keep it simple and respectful."
        features={[
          {
            icon: "Shield",
            title: "Information we collect",
            description:
              "Contact details you submit, message content, and basic analytics such as page views and device type.",
          },
          {
            icon: "Lock",
            title: "How we use information",
            description:
              "Respond to inquiries, send optional wellness emails if you opt in, and improve website usability.",
          },
          {
            icon: "Trash",
            title: "Data retention",
            description:
              "We retain inquiry emails as needed for customer support. You can request deletion by emailing hello@earthflowstudio.com.",
          },
        ]}
      />

      <CTABand
        headline="Questions about your privacy?"
        subheadline="Email us and we’ll respond within one business day."
        primaryCta={{ label: "Email Us", href: "mailto:hello@earthflowstudio.com" }}
        secondaryCta={{ label: "Visit Contact Page", href: "/contact" }}
        content={{ note: "We treat your information with care and transparency." }}
      />
    </main>
  );
}
