import 'server-only'
import { createClient } from '@/lib/supabase/server'
import type { Category, Order, Product } from '@/lib/types'

const PRODUCT_SELECT =
  'id, category_id, name, description, price, image, availability, created_at, updated_at, categories(name)'

export async function getCategories(): Promise<Category[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('categories')
    .select('id, name, description, created_at')
    .order('id')
  if (error) throw new Error(error.message)
  return data ?? []
}

export async function getProducts(): Promise<Product[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('products')
    .select(PRODUCT_SELECT)
    .order('category_id')
    .order('id')
  if (error) throw new Error(error.message)
  return (data ?? []) as unknown as Product[]
}

export async function getProduct(id: number): Promise<Product | null> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('products')
    .select(PRODUCT_SELECT)
    .eq('id', id)
    .maybeSingle()
  if (error) throw new Error(error.message)
  return data as unknown as Product | null
}

const ORDER_SELECT =
  'id, order_date, order_type, total_price, status, notes, customers(name, phone, address), order_items(id, product_id, product_name, quantity, price, subtotal)'

export async function getOrders(limit?: number): Promise<Order[]> {
  const supabase = await createClient()
  let query = supabase.from('orders').select(ORDER_SELECT).order('order_date', { ascending: false })
  if (limit) query = query.limit(limit)
  const { data, error } = await query
  if (error) throw new Error(error.message)
  return (data ?? []) as unknown as Order[]
}

export async function getDashboardStats() {
  const supabase = await createClient()
  const count = (table: 'products' | 'orders', status?: string) => {
    let q = supabase.from(table).select('id', { count: 'exact', head: true })
    if (status) q = q.eq('status', status)
    return q
  }
  const [products, orders, pending, completed, revenueRows] = await Promise.all([
    count('products'),
    count('orders'),
    count('orders', 'pending'),
    count('orders', 'completed'),
    supabase.from('orders').select('total_price').eq('status', 'completed'),
  ])
  const revenue = (revenueRows.data ?? []).reduce((sum, r) => sum + (r.total_price as number), 0)
  return {
    totalProducts: products.count ?? 0,
    totalOrders: orders.count ?? 0,
    pendingOrders: pending.count ?? 0,
    completedOrders: completed.count ?? 0,
    revenue,
  }
}
