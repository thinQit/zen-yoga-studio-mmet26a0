import Head from "next/head"

interface SEOHeadProps {
  title?: string
  description?: string
  canonicalUrl?: string
  ogImage?: string
}

export default function SEOHead({
  title = "CalmFlow Studio | Yoga & Wellness in Riverside",
  description = "Modern yoga and wellness studio offering mindful classes, restorative therapies, and membership plans.",
  canonicalUrl = "https://calmflowstudio.com",
  ogImage = "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_675,g_auto/v1/site-images/corporate/default.jpg",
}: Partial<SEOHeadProps>) {
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={ogImage} />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  )
}
