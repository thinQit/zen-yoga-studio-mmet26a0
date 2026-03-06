import Image from "next/image"
import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface BlogPost {
  title: string
  category: string
  author: string
  date: string
  readTime: string
  imageSrc: string
  href: string
}

interface BlogGridProps {
  heading?: string
  subheading?: string
  posts?: BlogPost[]
  className?: string
}

export default function BlogGrid({
  heading = "Wellness insights from our studio",
  subheading = "Guided breathing, mindful living tips, and instructor highlights.",
  posts = [
    {
      title: "Breathing rituals to calm the nervous system",
      category: "Mindfulness",
      author: "Maya Hernandez",
      date: "Mar 12, 2024",
      readTime: "5 min read",
      imageSrc: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_800,h_800,g_auto/v1/site-images/corporate/default.jpg",
      href: "#",
    },
    {
      title: "How to build a consistent home practice",
      category: "Lifestyle",
      author: "Jordan Lee",
      date: "Mar 5, 2024",
      readTime: "6 min read",
      imageSrc: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1000,h_750,g_auto/v1/site-images/corporate/default.jpg",
      href: "#",
    },
    {
      title: "The restorative power of evening flow",
      category: "Recovery",
      author: "Asha Patel",
      date: "Feb 27, 2024",
      readTime: "4 min read",
      imageSrc: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_675,g_auto/v1/site-images/corporate/default.jpg",
      href: "#",
    },
  ],
  className = "",
}: Partial<BlogGridProps>) {
  return (
    <section className={cn("py-20 md:py-28", className)} id="blog">
      <div className="mx-auto w-full max-w-7xl px-4 md:px-6">
        <div className="max-w-2xl space-y-4">
          <h2 className="text-3xl font-semibold text-foreground md:text-4xl">{heading}</h2>
          <p className="text-muted-foreground">{subheading}</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Card key={post.title} className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md">
              <div className="relative h-44 w-full">
                <Image src={post.imageSrc} alt={post.title} width={800} height={600} className="h-full w-full object-cover" />
              </div>
              <div className="space-y-3 p-5">
                <Badge variant="secondary">{post.category}</Badge>
                <h3 className="text-lg font-semibold text-foreground">
                  <Link href={post.href} className="hover:underline">
                    {post.title}
                  </Link>
                </h3>
                <div className="text-xs text-muted-foreground">
                  <p>{post.author}</p>
                  <p>
                    {post.date} • {post.readTime}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
