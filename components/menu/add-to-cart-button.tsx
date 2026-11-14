'use client'

import { Plus } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { useCart } from '@/components/cart/cart-provider'
import type { Product } from '@/lib/types'
import { cn } from '@/lib/utils'

export function AddToCartButton({
  product,
  quantity = 1,
  label = 'Tambah',
  className,
}: {
  product: Pick<Product, 'id' | 'name' | 'price' | 'image' | 'availability'>
  quantity?: number
  label?: string
  className?: string
}) {
  const { addItem } = useCart()

  return (
    <Button
      className={cn('rounded-full', className)}
      disabled={!product.availability}
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        addItem(
          { productId: product.id, name: product.name, price: product.price, image: product.image },
          quantity,
        )
        toast.success(`${product.name} ditambahkan ke keranjang`)
      }}
    >
      <Plus aria-hidden="true" />
      {product.availability ? label : 'Habis'}
    </Button>
  )
}
