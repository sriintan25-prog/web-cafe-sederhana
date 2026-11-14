import type { Metadata } from 'next'
import { CheckoutForm } from '@/components/checkout/checkout-form'

export const metadata: Metadata = { title: 'Checkout' }

export default function CheckoutPage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 md:px-6 md:py-14">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold md:text-4xl">Checkout</h1>
        <p className="text-muted-foreground">Lengkapi data pesanan, lalu konfirmasi lewat WhatsApp.</p>
      </div>
      <CheckoutForm />
    </div>
  )
}
