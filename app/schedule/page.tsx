import HeroSection from "@/components/HeroSection";
import ScheduleTable from "@/components/ScheduleTable";
import CTABand from "@/components/CTABand";

export default function SchedulePage() {
  return (
    <main className="flex flex-col">
      <HeroSection
        headline="Class schedule built for real life"
        subheadline="Morning energy, lunch resets, and evening wind-downs. Reserve your spot—walk-ins welcome if space allows."
        primaryCta={{ label: "Buy a Class Pack", href: "/membership#class-packs" }}
        secondaryCta={{ label: "Meet Instructors", href: "/instructors" }}
        content={{
          scheduleNotes: [
            "Doors open 15 minutes before class",
            "Late entry not permitted after 5 minutes",
            "Mats available to rent for $3",
          ],
          imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_675,g_auto/v1/site-images/corporate/default.jpg",
        }}
      />

      <ScheduleTable
        headline="This week at EarthFlow"
        subheadline="A consistent weekly rhythm with rotating workshops on weekends."
        primaryCta={{ label: "Email Me Updates", href: "/contact#contact-form" }}
        secondaryCta={{ label: "Membership Plans", href: "/membership" }}
        content={{
          timezone: "America/Los_Angeles",
          days: [
            {
              day: "Monday",
              classes: [
                {
                  time: "6:15am",
                  title: "Vinyasa Flow",
                  instructor: "Maya Chen",
                  duration: "60 min",
                  level: "All levels",
                  tags: ["Strength", "Mobility"],
                },
                {
                  time: "12:10pm",
                  title: "Gentle Yoga",
                  instructor: "Aisha Patel",
                  duration: "60 min",
                  level: "Beginner-friendly",
                  tags: ["Recovery"],
                },
                {
                  time: "6:30pm",
                  title: "Mobility & Core",
                  instructor: "Maya Chen",
                  duration: "50 min",
                  level: "All levels",
                  tags: ["Core", "Stability"],
                },
              ],
            },
            {
              day: "Tuesday",
              classes: [
                {
                  time: "7:00am",
                  title: "Foundations Flow",
                  instructor: "Jordan Alvarez",
                  duration: "60 min",
                  level: "Beginner-friendly",
                  tags: ["Basics"],
                },
                {
                  time: "5:45pm",
                  title: "Yin",
                  instructor: "Aisha Patel",
                  duration: "60 min",
                  level: "All levels",
                  tags: ["Deep stretch"],
                },
                {
                  time: "7:15pm",
                  title: "Breathwork Lab",
                  instructor: "Jordan Alvarez",
                  duration: "45 min",
                  level: "All levels",
                  tags: ["Stress relief"],
                },
              ],
            },
            {
              day: "Wednesday",
              classes: [
                {
                  time: "6:15am",
                  title: "Vinyasa Flow",
                  instructor: "Maya Chen",
                  duration: "60 min",
                  level: "All levels",
                  tags: ["Flow"],
                },
                {
                  time: "12:10pm",
                  title: "Breath + Stretch",
                  instructor: "Jordan Alvarez",
                  duration: "45 min",
                  level: "All levels",
                  tags: ["Reset"],
                },
                {
                  time: "6:30pm",
                  title: "Gentle Yoga",
                  instructor: "Aisha Patel",
                  duration: "60 min",
                  level: "Beginner-friendly",
                  tags: ["Recovery"],
                },
              ],
            },
            {
              day: "Thursday",
              classes: [
                {
                  time: "7:00am",
                  title: "Mobility & Core",
                  instructor: "Maya Chen",
                  duration: "50 min",
                  level: "All levels",
                  tags: ["Mobility"],
                },
                {
                  time: "5:45pm",
                  title: "Vinyasa Flow",
                  instructor: "Maya Chen",
                  duration: "60 min",
                  level: "All levels",
                  tags: ["Strength"],
                },
                {
                  time: "7:15pm",
                  title: "Yin + Sound",
                  instructor: "Aisha Patel",
                  duration: "75 min",
                  level: "All levels",
                  tags: ["Sound bath"],
                },
              ],
            },
            {
              day: "Friday",
              classes: [
                {
                  time: "6:15am",
                  title: "Foundations Flow",
                  instructor: "Jordan Alvarez",
                  duration: "60 min",
                  level: "Beginner-friendly",
                  tags: ["Basics"],
                },
                {
                  time: "12:10pm",
                  title: "Gentle Yoga",
                  instructor: "Aisha Patel",
                  duration: "60 min",
                  level: "Beginner-friendly",
                  tags: ["Recovery"],
                },
                {
                  time: "6:00pm",
                  title: "Flow + Core",
                  instructor: "Maya Chen",
                  duration: "60 min",
                  level: "All levels",
                  tags: ["Core"],
                },
              ],
            },
            {
              day: "Saturday",
              classes: [
                {
                  time: "9:00am",
                  title: "Vinyasa Flow",
                  instructor: "Maya Chen",
                  duration: "60 min",
                  level: "All levels",
                  tags: ["Weekend"],
                },
                {
                  time: "10:30am",
                  title: "Gentle Yoga",
                  instructor: "Aisha Patel",
                  duration: "60 min",
                  level: "Beginner-friendly",
                  tags: ["Recovery"],
                },
                {
                  time: "12:00pm",
                  title: "Workshop (Monthly)",
                  instructor: "Rotating",
                  duration: "90 min",
                  level: "All levels",
                  tags: ["Workshop"],
                },
              ],
            },
            {
              day: "Sunday",
              classes: [
                {
                  time: "10:00am",
                  title: "Yin",
                  instructor: "Aisha Patel",
                  duration: "60 min",
                  level: "All levels",
                  tags: ["Deep stretch"],
                },
                {
                  time: "5:00pm",
                  title: "Yin + Sound",
                  instructor: "Aisha Patel",
                  duration: "75 min",
                  level: "All levels",
                  tags: ["Restorative"],
                },
              ],
            },
          ],
          reservationCta: {
            label: "Reserve by Email",
            email: "hello@earthflowstudio.com",
            instructions:
              "Send the class name + time + your phone number. We’ll confirm availability.",
          },
        }}
      />

      <CTABand
        headline="Make it a habit with membership"
        subheadline="Unlimited classes, priority booking for workshops, and discounts on recovery add-ons."
        primaryCta={{ label: "See Plans", href: "/membership" }}
        secondaryCta={{ label: "Contact Us", href: "/contact" }}
        content={{
          benefits: [
            "Priority access to limited-capacity Yin + Sound",
            "10% off Recovery Lounge add-ons",
            "Bring-a-friend guest pass each month (Unlimited plan)",
          ],
        }}
      />
    </main>
  );
}
