import type { OrderStatus, OrderType } from './types'

const rupiah = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
})

export function formatRupiah(value: number) {
  return rupiah.format(value).replace(/\s/g, '')
}

export function formatDate(value: string) {
  return new Intl.DateTimeFormat('id-ID', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Jakarta',
  }).format(new Date(value))
}

export function formatOrderId(id: number) {
  return `ORD-${String(id).padStart(4, '0')}`
}

export const ORDER_TYPE_LABEL: Record<OrderType, string> = {
  dine_in: 'Dine-in',
  takeaway: 'Takeaway',
  delivery: 'Delivery',
}

export const ORDER_STATUS_LABEL: Record<OrderStatus, string> = {
  pending: 'Menunggu Konfirmasi',
  processing: 'Diproses',
  completed: 'Selesai',
  cancelled: 'Dibatalkan',
}

export const ORDER_STATUSES: OrderStatus[] = ['pending', 'processing', 'completed', 'cancelled']
