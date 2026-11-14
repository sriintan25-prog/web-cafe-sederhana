import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { ProductPurchase } from '@/components/menu/product-purchase'
import { getProduct } from '@/lib/data'
import { formatRupiah } from '@/lib/format'

type Props = { params: Promise<{ id: string }> }

async function load(idParam: string) {
  const id = Number(idParam)
  if (!Number.isInteger(id) || id <= 0) return null
  return getProduct(id)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await load((await params).id)
  return product ? { title: product.name, description: product.description ?? undefined } : { title: 'Menu tidak ditemukan' }
}

export default async function ProductDetailPage({ params }: Props) {
  const product = await load((await params).id)
  if (!product) notFound()

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 md:px-6 md:py-14">
      <Link href="/menu" className="flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
        <ArrowLeft className="size-4" aria-hidden="true" />
        Kembali ke menu
      </Link>
      <div className="grid gap-8 md:grid-cols-2 md:gap-14">
        <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-muted shadow-[0_20px_50px_-24px_rgba(43,33,24,0.3)]">
          {product.image && (
            <Image src={product.image} alt={product.name} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          )}
        </div>
        <div className="flex flex-col gap-5 md:py-6">
          <div className="flex flex-wrap items-center gap-2">
            {product.categories?.name && (
              <span className="rounded-full bg-accent px-3 py-1 text-xs font-medium">{product.categories.name}</span>
            )}
            <span
              className={
                product.availability
                  ? 'rounded-full bg-success/10 px-3 py-1 text-xs font-medium text-success'
                  : 'rounded-full bg-destructive/10 px-3 py-1 text-xs font-medium text-destructive'
              }
            >
              {product.availability ? 'Tersedia' : 'Tidak tersedia'}
            </span>
          </div>
          <h1 className="text-3xl font-semibold md:text-4xl">{product.name}</h1>
          <p className="font-heading text-2xl font-semibold text-primary">{formatRupiah(product.price)}</p>
          <p className="leading-relaxed text-muted-foreground">{product.description}</p>
          <ProductPurchase product={product} />
        </div>
      </div>
    </div>
  )
}
