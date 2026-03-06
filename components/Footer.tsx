import Link from "next/link"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

interface FooterProps {
  studioName?: string
  addressLines?: string[]
  hours?: string[]
  navLinks?: { label: string; href: string }[]
  socialLinks?: { label: string; href: string }[]
  legalLinks?: { label: string; href: string }[]
  className?: string
}

export default function Footer({
  studioName = "CalmFlow Yoga & Wellness",
  addressLines = ["214 Meadowlark Lane", "Riverside, CA 92507"],
  hours = ["Mon–Fri: 6:00am – 8:30pm", "Sat–Sun: 8:00am – 6:00pm"],
  navLinks = [
    { label: "Schedule", href: "#schedule" },
    { label: "Membership", href: "#membership" },
    { label: "Instructors", href: "#instructors" },
    { label: "Contact", href: "#contact" },
  ],
  socialLinks = [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Facebook", href: "https://facebook.com" },
    { label: "YouTube", href: "https://youtube.com" },
  ],
  legalLinks = [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms", href: "#" },
    { label: "Accessibility", href: "#" },
  ],
  className = "",
}: Partial<FooterProps>) {
  return (
    <footer className={cn("border-t border-border bg-[#F0F4F8] text-sm text-muted-foreground", className)}>
      <div className="mx-auto w-full max-w-7xl px-4 py-12 md:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-4">
            <h3 className="text-base font-semibold text-foreground">{studioName}</h3>
            <div className="space-y-1">
              {addressLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <div className="space-y-1">
              {hours.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground">Explore</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground">Community</h4>
            <ul className="space-y-2">
              {socialLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground">Legal</h4>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Separator className="my-8" />
        <div className="flex flex-col items-start justify-between gap-3 text-xs md:flex-row md:items-center">
          <p>© 2024 CalmFlow Studio. All rights reserved.</p>
          <p>Designed with calm and care.</p>
        </div>
      </div>
    </footer>
  )
}
