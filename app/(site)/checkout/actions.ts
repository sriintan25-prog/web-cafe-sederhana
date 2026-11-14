'use server'

import { createClient } from '@/lib/supabase/server'
import type { OrderType, PlacedOrder } from '@/lib/types'

export type PlaceOrderInput = {
  name: string
  phone: string
  orderType: OrderType
  address: string
  notes: string
  items: { productId: number; quantity: number }[]
}

export type PlaceOrderResult = { ok: true; order: PlacedOrder } | { ok: false; error: string }

const KNOWN_ERRORS = [
  'Nama tidak valid',
  'Nomor WhatsApp tidak valid',
  'Metode pemesanan tidak valid',
  'Alamat pengantaran wajib diisi',
  'Catatan terlalu panjang',
  'Keranjang kosong',
  'Jumlah produk tidak valid',
  'Maksimal 100 item per pesanan',
  'Beberapa produk tidak tersedia',
]

function normalizePhone(phone: string) {
  const digits = phone.replace(/[^\d]/g, '')
  if (digits.startsWith('0')) return `62${digits.slice(1)}`
  return digits
}

export async function placeOrder(input: PlaceOrderInput): Promise<PlaceOrderResult> {
  const phone = normalizePhone(input.phone ?? '')
  if (!input.name?.trim() || input.name.trim().length < 2) return { ok: false, error: 'Nama wajib diisi (min. 2 karakter)' }
  if (!/^\d{9,16}$/.test(phone)) return { ok: false, error: 'Nomor WhatsApp tidak valid' }
  if (!['dine_in', 'takeaway', 'delivery'].includes(input.orderType)) return { ok: false, error: 'Metode pemesanan tidak valid' }
  if (input.orderType === 'delivery' && (input.address ?? '').trim().length < 5)
    return { ok: false, error: 'Alamat pengantaran wajib diisi' }
  if (!Array.isArray(input.items) || input.items.length === 0) return { ok: false, error: 'Keranjang kosong' }

  const items = input.items.map((i) => ({ product_id: Number(i.productId), quantity: Number(i.quantity) }))
  if (items.some((i) => !Number.isInteger(i.product_id) || !Number.isInteger(i.quantity) || i.quantity < 1 || i.quantity > 50))
    return { ok: false, error: 'Jumlah produk tidak valid' }

  const supabase = await createClient()
  const { data, error } = await supabase.rpc('place_order', {
    p_name: input.name.trim().slice(0, 100),
    p_phone: phone,
    p_address: input.orderType === 'delivery' ? input.address.trim().slice(0, 300) : '',
    p_order_type: input.orderType,
    p_notes: (input.notes ?? '').trim().slice(0, 500),
    p_items: items,
  })

  if (error) {
    const known = KNOWN_ERRORS.find((k) => error.message.includes(k))
    console.error('[checkout] place_order failed:', error.message)
    return { ok: false, error: known ?? 'Pesanan gagal dibuat. Silakan coba lagi.' }
  }

  return { ok: true, order: data as PlacedOrder }
}
