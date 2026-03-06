import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface ContactSplitProps {
  heading?: string
  description?: string
  addressLines?: string[]
  hours?: string[]
  phone?: string
  email?: string
  mapImageSrc?: string
  className?: string
}

export default function ContactSplit({
  heading = "Visit CalmFlow Studio",
  description = "We are located near the Riverside greenway with free parking and easy transit access.",
  addressLines = ["214 Meadowlark Lane", "Riverside, CA 92507"],
  hours = ["Mon–Fri: 6:00am – 8:30pm", "Sat–Sun: 8:00am – 6:00pm"],
  phone = "(909) 555-0147",
  email = "hello@calmflowstudio.com",
  mapImageSrc = "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1000,h_750,g_auto/v1/site-images/corporate/default.jpg",
  className = "",
}: Partial<ContactSplitProps>) {
  return (
    <section className={cn("bg-white py-20 md:py-28", className)} id="contact">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 md:grid-cols-2 md:px-6">
        <div className="space-y-6">
          <div className="space-y-3">
            <h2 className="text-3xl font-semibold text-foreground md:text-4xl">{heading}</h2>
            <p className="text-muted-foreground">{description}</p>
          </div>
          <div className="space-y-2 text-sm text-muted-foreground">
            {addressLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <p>{phone}</p>
            <p>{email}</p>
          </div>
          <div className="space-y-1 text-sm text-muted-foreground">
            {hours.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <Button className="rounded-xl px-6 py-3 font-semibold" asChild>
            <Link href="mailto:hello@calmflowstudio.com">Email Us</Link>
          </Button>
        </div>
        <div className="relative overflow-hidden rounded-3xl border border-border bg-[#F0F4F8] shadow-sm">
          <Image src={mapImageSrc} alt="Studio neighborhood map" width={800} height={600} className="h-full w-full object-cover" />
          <div className="absolute bottom-4 left-4 rounded-2xl bg-white/90 px-4 py-3 text-xs text-muted-foreground shadow-sm">
            <p className="font-semibold text-foreground">Parking: Lot B</p>
            <p>Near Riverside Greenway Trail</p>
          </div>
        </div>
      </div>
    </section>
  )
}
