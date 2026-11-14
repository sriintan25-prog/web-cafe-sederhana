import { Hero } from '@/components/home/hero'
import { FeaturedMenu } from '@/components/home/featured-menu'
import { AboutSection } from '@/components/home/about-section'
import { WhyChooseUs } from '@/components/home/why-choose-us'
import { ContactSection } from '@/components/home/contact-section'
import { getProducts } from '@/lib/data'

export default async function HomePage() {
  const products = await getProducts().catch(() => [])
  const featuredNames = ['Cafe Latte', 'Caramel Macchiato', 'Matcha Latte', 'Beef Burger', 'Croissant', 'Cheese Cake']
  const featured = featuredNames
    .map((n) => products.find((p) => p.name === n))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
  const list = featured.length >= 4 ? featured : products.filter((p) => p.availability).slice(0, 6)

  return (
    <>
      <Hero />
      <FeaturedMenu products={list} />
      <AboutSection />
      <WhyChooseUs />
      <ContactSection />
    </>
  )
}
