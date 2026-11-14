import type { Metadata } from 'next'
import { CartView } from '@/components/cart/cart-view'

export const metadata: Metadata = { title: 'Keranjang' }

export default function CartPage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 md:px-6 md:py-14">
      <h1 className="text-3xl font-semibold md:text-4xl">Keranjang</h1>
      <CartView />
    </div>
  )
}
