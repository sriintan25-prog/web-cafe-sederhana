import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ProductCard } from '@/components/menu/product-card'
import { SectionHeading } from '@/components/site/section-heading'
import { buttonVariants } from '@/components/ui/button'
import type { Product } from '@/lib/types'
import { cn } from '@/lib/utils'

export function FeaturedMenu({ products }: { products: Product[] }) {
  return (
    <section className="bg-card/60 py-16 md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 md:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Menu Unggulan"
            title="Favorit para pelanggan"
            description="Pilihan yang paling sering dipesan, dari kopi susu hingga dessert yang dipanggang setiap pagi."
          />
          <Link href="/menu" className={cn(buttonVariants({ variant: 'outline' }), 'h-10 w-fit rounded-full bg-card px-5')}>
            Lihat semua menu
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        {products.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground">
            Menu belum tersedia saat ini.
          </p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
