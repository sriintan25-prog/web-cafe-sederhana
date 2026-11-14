export type Category = {
  id: number
  name: string
  description: string | null
  created_at: string
}

export type Product = {
  id: number
  category_id: number | null
  name: string
  description: string | null
  price: number
  image: string | null
  availability: boolean
  created_at: string
  updated_at: string
  categories?: { name: string } | null
}

export type OrderType = 'dine_in' | 'takeaway' | 'delivery'
export type OrderStatus = 'pending' | 'processing' | 'completed' | 'cancelled'

export type OrderItem = {
  id: number
  product_id: number | null
  product_name: string
  quantity: number
  price: number
  subtotal: number
}

export type Order = {
  id: number
  order_date: string
  order_type: OrderType
  total_price: number
  status: OrderStatus
  notes: string | null
  customers: { name: string; phone: string; address: string | null } | null
  order_items?: OrderItem[]
}

export type CartItem = {
  productId: number
  name: string
  price: number
  image: string | null
  quantity: number
}

export type PlacedOrder = {
  id: number
  total: number
  items: { name: string; quantity: number; price: number; subtotal: number }[]
}
