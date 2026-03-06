import Link from "next/link"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface NavbarProps {
  logoText?: string
  links?: { label: string; href: string }[]
  ctaLabel?: string
  ctaHref?: string
  className?: string
}

export default function Navbar({
  logoText = "CalmFlow Studio",
  links = [
    { label: "Schedule", href: "#schedule" },
    { label: "Classes", href: "#classes" },
    { label: "Instructors", href: "#instructors" },
    { label: "Membership", href: "#membership" },
    { label: "Blog", href: "#blog" },
    { label: "Contact", href: "#contact" },
  ],
  ctaLabel = "Book a Class",
  ctaHref = "#contact",
  className = "",
}: Partial<NavbarProps>) {
  return (
    <header className={cn("sticky top-0 z-50 w-full border-b border-border/60 bg-white/80 backdrop-blur", className)}>
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold text-foreground">
          <span className="h-2 w-2 rounded-full bg-[#48CAE4]" />
          <span>{logoText}</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="transition-colors hover:text-foreground">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Button className="rounded-xl px-6 py-3 font-semibold" asChild>
            <Link href={ctaHref}>{ctaLabel}</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
