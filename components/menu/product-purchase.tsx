'use client'

import { useState } from 'react'
import { AddToCartButton } from './add-to-cart-button'
import { QuantityStepper } from '@/components/cart/quantity-stepper'
import { formatRupiah } from '@/lib/format'
import type { Product } from '@/lib/types'

export function ProductPurchase({ product }: { product: Product }) {
  const [qty, setQty] = useState(1)

  return (
    <div className="mt-2 flex flex-col gap-4 rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between gap-4">
        <span className="text-sm font-medium">Jumlah</span>
        <QuantityStepper value={qty} onChange={setQty} label={product.name} size="lg" />
      </div>
      <div className="flex items-center justify-between border-t border-border pt-4 text-sm">
        <span className="text-muted-foreground">Subtotal</span>
        <span className="font-heading text-lg font-semibold">{formatRupiah(product.price * qty)}</span>
      </div>
      <AddToCartButton product={product} quantity={qty} label="Tambah ke Keranjang" className="h-12 text-base" />
    </div>
  )
}
