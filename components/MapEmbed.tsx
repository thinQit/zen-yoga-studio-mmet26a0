import { cn } from "@/lib/utils"

interface MapEmbedProps {
  title?: string
  src?: string
  className?: string
}

export default function MapEmbed({
  title = "CalmFlow Studio Map",
  src = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3301.935293294495!2d-117.352!3d33.981!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80dcabfd6f6f9b2f%3A0x1234567890abcdef!2sRiverside%2C%20CA!5e0!3m2!1sen!2sus!4v1720000000000!5m2!1sen!2sus",
  className = "",
}: Partial<MapEmbedProps>) {
  return (
    <div className={cn("relative w-full overflow-hidden rounded-2xl border border-border shadow-sm", className)}>
      <iframe
        title={title}
        src={src}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-80 w-full md:h-96"
      />
    </div>
  )
}
