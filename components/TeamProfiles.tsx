import Image from "next/image"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface TeamMember {
  name: string
  role: string
  credentials: string
  specialties: string[]
  signatureClass: string
  imageSrc: string
}

interface TeamProfilesProps {
  heading?: string
  subheading?: string
  members?: TeamMember[]
  className?: string
}

export default function TeamProfiles({
  heading = "Meet our compassionate instructors",
  subheading = "Each instructor combines evidence-based movement with mindful coaching for every level.",
  members = [
    {
      name: "Maya Hernandez",
      role: "Lead Instructor",
      credentials: "E-RYT 500, Trauma-Informed Yoga",
      specialties: ["Vinyasa", "Breathwork", "Alignment"],
      signatureClass: "Morning Flow Foundations",
      imageSrc: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1000,h_750,g_auto/v1/site-images/corporate/default.jpg",
    },
    {
      name: "Jordan Lee",
      role: "Wellness Coach",
      credentials: "NASM-CPT, Restorative Yoga",
      specialties: ["Mobility", "Strength", "Mindfulness"],
      signatureClass: "Core & Balance Lab",
      imageSrc: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1000,h_750,g_auto/v1/site-images/corporate/default.jpg",
    },
    {
      name: "Asha Patel",
      role: "Meditation Guide",
      credentials: "Meditation Teacher, Yoga Nidra",
      specialties: ["Restorative", "Sound Bath", "Stress Relief"],
      signatureClass: "Evening Unwind",
      imageSrc: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1000,h_750,g_auto/v1/site-images/corporate/default.jpg",
    },
  ],
  className = "",
}: Partial<TeamProfilesProps>) {
  return (
    <section className={cn("bg-white py-20 md:py-28", className)} id="instructors">
      <div className="mx-auto w-full max-w-7xl px-4 md:px-6">
        <div className="max-w-2xl space-y-4">
          <h2 className="text-3xl font-semibold text-foreground md:text-4xl">{heading}</h2>
          <p className="text-muted-foreground">{subheading}</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {members.map((member) => (
            <Card key={member.name} className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
              <div className="relative h-48 w-full overflow-hidden rounded-2xl">
                <Image src={member.imageSrc} alt={member.name} width={800} height={600} className="h-full w-full object-cover" />
              </div>
              <div className="mt-4 space-y-3">
                <div>
                  <h3 className="text-xl font-semibold text-foreground">{member.name}</h3>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </div>
                <p className="text-sm font-medium text-[#0077B6]">{member.credentials}</p>
                <div className="flex flex-wrap gap-2">
                  {member.specialties.map((item) => (
                    <Badge key={item} variant="secondary">
                      {item}
                    </Badge>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">
                  Signature class: <span className="font-semibold text-foreground">{member.signatureClass}</span>
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
