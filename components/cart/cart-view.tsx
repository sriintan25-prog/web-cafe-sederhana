'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ShoppingBag, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { useCart } from './cart-provider'
import { QuantityStepper } from './quantity-stepper'
import { Button, buttonVariants } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { formatRupiah } from '@/lib/format'
import { cn } from '@/lib/utils'

export function EmptyCart() {
  return (
    <div className="flex flex-col items-center gap-5 rounded-[2rem] border border-dashed border-border bg-card px-6 py-16 text-center">
      <span className="flex size-20 items-center justify-center rounded-full bg-accent">
        <ShoppingBag className="size-9 text-primary" aria-hidden="true" />
      </span>
      <div className="flex flex-col gap-2">
        <h2 className="text-xl font-semibold">Keranjangmu masih kosong</h2>
        <p className="max-w-sm text-sm text-muted-foreground">
          Yuk, pilih kopi atau hidangan favoritmu terlebih dahulu.
        </p>
      </div>
      <Link href="/menu" className={cn(buttonVariants({ size: 'lg' }), 'h-11 rounded-full px-6')}>
        Lihat Menu
      </Link>
    </div>
  )
}

export function CartView() {
  const { items, hydrated, subtotal, setQuantity, removeItem } = useCart()

  if (!hydrated) {
    return (
      <div className="flex flex-col gap-3" aria-busy="true">
        <Skeleton className="h-28 rounded-2xl" />
        <Skeleton className="h-28 rounded-2xl" />
      </div>
    )
  }

  if (items.length === 0) return <EmptyCart />

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1fr_360px]">
      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <li key={item.productId} className="flex gap-4 rounded-2xl border border-border bg-card p-3 sm:p-4">
            <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-muted sm:size-24">
              {item.image && <Image src={item.image} alt={item.name} fill sizes="96px" className="object-cover" />}
            </div>
            <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <Link href={`/menu/${item.productId}`} className="font-semibold hover:text-primary">
                    {item.name}
                  </Link>
                  <p className="text-sm text-muted-foreground">{formatRupiah(item.price)}</p>
                </div>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  className="shrink-0 rounded-full text-muted-foreground hover:text-destructive"
                  onClick={() => {
                    removeItem(item.productId)
                    toast.success(`${item.name} dihapus dari keranjang`)
                  }}
                  aria-label={`Hapus ${item.name}`}
                >
                  <Trash2 aria-hidden="true" />
                </Button>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <QuantityStepper value={item.quantity} onChange={(v) => setQuantity(item.productId, v)} label={item.name} />
                <span className="font-heading font-semibold">{formatRupiah(item.price * item.quantity)}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <aside className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 lg:sticky lg:top-24">
        <h2 className="text-lg font-semibold">Ringkasan</h2>
        <dl className="flex flex-col gap-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} item)</dt>
            <dd>{formatRupiah(subtotal)}</dd>
          </div>
          <div className="flex justify-between border-t border-border pt-3 text-base font-semibold">
            <dt>Total</dt>
            <dd className="font-heading text-primary">{formatRupiah(subtotal)}</dd>
          </div>
        </dl>
        <Link href="/checkout" className={cn(buttonVariants({ size: 'lg' }), 'h-12 rounded-full text-base')}>
          Checkout
        </Link>
        <Link href="/menu" className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'h-11 rounded-full')}>
          Lanjutkan Belanja
        </Link>
      </aside>
    </div>
  )
}
