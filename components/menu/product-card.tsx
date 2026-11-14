import Link from 'next/link'
import Image from 'next/image'
import { AddToCartButton } from './add-to-cart-button'
import { formatRupiah } from '@/lib/format'
import type { Product } from '@/lib/types'
import { cn } from '@/lib/utils'

export function ProductCard({ product }: { product: Product }) {
  return (
    <article
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card shadow-[0_1px_2px_rgba(43,33,24,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_-12px_rgba(43,33,24,0.18)]',
        !product.availability && 'opacity-75',
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : null}
        {product.categories?.name && (
          <span className="absolute top-3 left-3 rounded-full bg-background/90 px-3 py-1 text-xs font-medium backdrop-blur">
            {product.categories.name}
          </span>
        )}
        {!product.availability && (
          <span className="absolute top-3 right-3 rounded-full bg-foreground/85 px-3 py-1 text-xs font-medium text-background">
            Tidak tersedia
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="text-base font-semibold">
          <Link href={`/menu/${product.id}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {product.name}
          </Link>
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">{product.description}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-2">
          <span className="font-heading text-base font-semibold text-primary">{formatRupiah(product.price)}</span>
          <AddToCartButton product={product} className="relative z-10 h-9 px-4" />
        </div>
      </div>
    </article>
  )
}
