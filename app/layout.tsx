import "./globals.css";
import { Poppins, Nunito } from "next/font/google";
import NavbarSticky from "@/components/NavbarSticky";
import FooterMultiColumn from "@/components/FooterMultiColumn";

const headingFont = Poppins({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const bodyFont = Nunito({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <body className="min-h-screen bg-background text-foreground">
        <NavbarSticky
          logo="EarthFlow Yoga & Wellness"
          navItems={[
            { label: "Home", href: "/" },
            { label: "Schedule", href: "/schedule" },
            { label: "Classes", href: "/classes" },
            { label: "Instructors", href: "/instructors" },
            { label: "Membership", href: "/membership" },
            { label: "Blog", href: "/blog" },
            { label: "Contact", href: "/contact" },
          ]}
          ctaLabel="View Schedule"
          ctaHref="/schedule"
        />
        {children}
        <FooterMultiColumn
          brand="EarthFlow Yoga & Wellness"
          description="A modern yoga and wellness studio in Portland offering breath-led movement, recovery, and calm community."
          columns={[
            {
              title: "Studio",
              links: [
                { label: "Schedule", href: "/schedule" },
                { label: "Classes", href: "/classes" },
                { label: "Instructors", href: "/instructors" },
                { label: "Membership", href: "/membership" },
              ],
            },
            {
              title: "Resources",
              links: [
                { label: "Blog", href: "/blog" },
                { label: "FAQ", href: "/#faq" },
                { label: "Contact", href: "/contact" },
              ],
            },
            {
              title: "Legal",
              links: [
                { label: "Privacy Policy", href: "/privacy" },
                { label: "Terms", href: "/terms" },
              ],
            },
          ]}
          copyright="© 2026 EarthFlow Yoga & Wellness. All rights reserved."
        />
      </body>
    </html>
  );
}
