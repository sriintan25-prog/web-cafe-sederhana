'use client'

import { useState, useTransition } from 'react'
import { CheckCircle2, Loader2, MessageCircle, Store, ShoppingBag, Bike } from 'lucide-react'
import { toast } from 'sonner'
import Link from 'next/link'
import { useCart } from '@/components/cart/cart-provider'
import { EmptyCart } from '@/components/cart/cart-view'
import { Button, buttonVariants } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Skeleton } from '@/components/ui/skeleton'
import { placeOrder } from '@/app/(site)/checkout/actions'
import { CAFE, whatsappLink } from '@/lib/config'
import { formatOrderId, formatRupiah, ORDER_TYPE_LABEL } from '@/lib/format'
import type { OrderType, PlacedOrder } from '@/lib/types'
import { cn } from '@/lib/utils'

type Errors = Partial<Record<'name' | 'phone' | 'address', string>>

const ORDER_TYPES: { value: OrderType; icon: typeof Store; hint: string }[] = [
  { value: 'dine_in', icon: Store, hint: 'Makan di kafe' },
  { value: 'takeaway', icon: ShoppingBag, hint: 'Ambil sendiri' },
  { value: 'delivery', icon: Bike, hint: 'Diantar ke alamat' },
]

function buildWhatsappMessage(order: PlacedOrder, form: { name: string; phone: string; orderType: OrderType; address: string; notes: string }) {
  const lines = [
    `Halo ${CAFE.name}, saya ingin memesan:`,
    '',
    `*No. Pesanan:* ${formatOrderId(order.id)}`,
    `*Nama:* ${form.name}`,
    `*WhatsApp:* ${form.phone}`,
    `*Metode:* ${ORDER_TYPE_LABEL[form.orderType]}`,
    ...(form.orderType === 'delivery' ? [`*Alamat:* ${form.address}`] : []),
    '',
    '*Pesanan:*',
    ...order.items.map((i) => `- ${i.name} x${i.quantity} = ${formatRupiah(i.subtotal)}`),
    '',
    `*Total:* ${formatRupiah(order.total)}`,
    ...(form.notes.trim() ? ['', `*Catatan:* ${form.notes.trim()}`] : []),
  ]
  return lines.join('\n')
}

export function CheckoutForm() {
  const { items, hydrated, subtotal, clear } = useCart()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [orderType, setOrderType] = useState<OrderType>('dine_in')
  const [address, setAddress] = useState('')
  const [notes, setNotes] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [pending, startTransition] = useTransition()
  const [placed, setPlaced] = useState<{ order: PlacedOrder; link: string } | null>(null)

  if (placed) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center gap-5 rounded-[2rem] border border-border bg-card px-6 py-12 text-center">
        <CheckCircle2 className="size-14 text-success" aria-hidden="true" />
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl font-semibold">Pesanan berhasil dibuat</h2>
          <p className="text-muted-foreground">
            {`Nomor pesanan ${formatOrderId(placed.order.id)} · Total ${formatRupiah(placed.order.total)}. Kirim pesan WhatsApp untuk konfirmasi.`}
          </p>
        </div>
        <a href={placed.link} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ size: 'lg' }), 'h-12 rounded-full px-6')}>
          <MessageCircle aria-hidden="true" />
          Buka WhatsApp
        </a>
        <Link href="/menu" className="text-sm text-muted-foreground underline-offset-4 hover:underline">
          Kembali ke menu
        </Link>
      </div>
    )
  }

  if (!hydrated) return <Skeleton className="h-96 rounded-2xl" />
  if (items.length === 0) return <EmptyCart />

  function validate(): Errors {
    const e: Errors = {}
    if (name.trim().length < 2) e.name = 'Nama wajib diisi (min. 2 karakter)'
    const digits = phone.replace(/[^\d]/g, '')
    if (!/^(0|62)8\d{7,12}$/.test(digits)) e.phone = 'Masukkan nomor WhatsApp yang valid, contoh 081234567890'
    if (orderType === 'delivery' && address.trim().length < 5) e.address = 'Alamat pengantaran wajib diisi'
    return e
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length > 0) {
      toast.error('Periksa kembali data pesanan')
      return
    }
    startTransition(async () => {
      const result = await placeOrder({
        name,
        phone,
        orderType,
        address,
        notes,
        items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
      })
      if (!result.ok) {
        toast.error(result.error)
        return
      }
      const link = whatsappLink(buildWhatsappMessage(result.order, { name: name.trim(), phone, orderType, address: address.trim(), notes }))
      clear()
      setPlaced({ order: result.order, link })
      toast.success('Pesanan berhasil dibuat')
      window.open(link, '_blank', 'noopener,noreferrer')
    })
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid items-start gap-8 lg:grid-cols-[1fr_380px]">
      <div className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-5 sm:p-7">
        <h2 className="text-lg font-semibold">Data Pelanggan</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="name">Nama pelanggan</Label>
            <Input
              id="name"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'name-error' : undefined}
              className="h-11"
              placeholder="Nama lengkap"
            />
            {errors.name && <p id="name-error" className="text-sm text-destructive">{errors.name}</p>}
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="phone">Nomor WhatsApp</Label>
            <Input
              id="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'phone-error' : undefined}
              className="h-11"
              placeholder="081234567890"
            />
            {errors.phone && <p id="phone-error" className="text-sm text-destructive">{errors.phone}</p>}
          </div>
        </div>

        <fieldset className="flex flex-col gap-3">
          <legend className="mb-3 text-sm font-medium">Metode pemesanan</legend>
          <div className="grid gap-3 sm:grid-cols-3">
            {ORDER_TYPES.map(({ value, icon: Icon, hint }) => (
              <label
                key={value}
                className={cn(
                  'flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition-colors has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50',
                  orderType === value ? 'border-primary bg-accent' : 'border-border hover:border-secondary',
                )}
              >
                <input
                  type="radio"
                  name="orderType"
                  value={value}
                  checked={orderType === value}
                  onChange={() => setOrderType(value)}
                  className="sr-only"
                />
                <Icon className={cn('size-5', orderType === value ? 'text-primary' : 'text-muted-foreground')} aria-hidden="true" />
                <span className="flex flex-col">
                  <span className="text-sm font-semibold">{ORDER_TYPE_LABEL[value]}</span>
                  <span className="text-xs text-muted-foreground">{hint}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        {orderType === 'delivery' && (
          <div className="flex flex-col gap-2">
            <Label htmlFor="address">Alamat pengantaran</Label>
            <Textarea
              id="address"
              autoComplete="street-address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              aria-invalid={Boolean(errors.address)}
              aria-describedby={errors.address ? 'address-error' : undefined}
              placeholder="Nama jalan, nomor rumah, patokan"
              rows={3}
            />
            {errors.address && <p id="address-error" className="text-sm text-destructive">{errors.address}</p>}
          </div>
        )}

        <div className="flex flex-col gap-2">
          <Label htmlFor="notes">
            Catatan pesanan <span className="font-normal text-muted-foreground">(opsional)</span>
          </Label>
          <Textarea
            id="notes"
            value={notes}
            maxLength={500}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Contoh: less sugar, tanpa es"
            rows={3}
          />
        </div>
      </div>

      <aside className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 lg:sticky lg:top-24">
        <h2 className="text-lg font-semibold">Ringkasan Pesanan</h2>
        <ul className="flex flex-col gap-3 text-sm">
          {items.map((i) => (
            <li key={i.productId} className="flex justify-between gap-3">
              <span className="min-w-0">
                <span className="font-medium">{i.name}</span>
                <span className="text-muted-foreground">{` x${i.quantity}`}</span>
              </span>
              <span className="shrink-0">{formatRupiah(i.price * i.quantity)}</span>
            </li>
          ))}
        </ul>
        <dl className="flex flex-col gap-2 border-t border-border pt-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Subtotal</dt>
            <dd>{formatRupiah(subtotal)}</dd>
          </div>
          <div className="flex justify-between text-base font-semibold">
            <dt>Total Pembayaran</dt>
            <dd className="font-heading text-primary">{formatRupiah(subtotal)}</dd>
          </div>
        </dl>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Total final dihitung ulang oleh sistem berdasarkan harga menu terbaru.
        </p>
        <Button type="submit" size="lg" className="h-12 rounded-full text-base" disabled={pending}>
          {pending ? <Loader2 className="animate-spin" aria-hidden="true" /> : <MessageCircle aria-hidden="true" />}
          {pending ? 'Memproses...' : 'Pesan Sekarang'}
        </Button>
      </aside>
    </form>
  )
}
