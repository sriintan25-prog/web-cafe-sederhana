import type { Metadata } from 'next'
import { MenuBrowser } from '@/components/menu/menu-browser'
import { getCategories, getProducts } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Menu',
  description: 'Daftar lengkap menu kopi, non-kopi, makanan, dan dessert Web Cafe Sederhana.',
}

export default async function MenuPage() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()])

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 md:px-6 md:py-14">
      <header className="flex flex-col gap-3">
        <span className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">Menu Kami</span>
        <h1 className="text-3xl font-semibold md:text-4xl">Pilih favoritmu hari ini</h1>
        <p className="max-w-xl leading-relaxed text-muted-foreground">
          Semua menu dibuat segar setiap hari. Tambahkan ke keranjang lalu selesaikan pesanan lewat WhatsApp.
        </p>
      </header>
      <MenuBrowser products={products} categories={categories} />
    </div>
  )
}
