'use client'

import { useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import { ProductCard } from './product-card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import type { Category, Product } from '@/lib/types'
import { cn } from '@/lib/utils'

export function MenuBrowser({ products, categories }: { products: Product[]; categories: Category[] }) {
  const [category, setCategory] = useState<number | 'all'>('all')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter(
      (p) => (category === 'all' || p.category_id === category) && (!q || p.name.toLowerCase().includes(q)),
    )
  }, [products, category, query])

  const available = filtered.filter((p) => p.availability).length
  const tabs: { id: number | 'all'; name: string }[] = [{ id: 'all', name: 'Semua Menu' }, ...categories]

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:px-0" role="group" aria-label="Filter kategori">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setCategory(t.id)}
              aria-pressed={category === t.id}
              className={cn(
                'shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                category === t.id
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-muted-foreground hover:border-secondary hover:text-foreground',
              )}
            >
              {t.name}
            </button>
          ))}
        </div>
        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <label htmlFor="menu-search" className="sr-only">Cari menu</label>
          <Input
            id="menu-search"
            type="search"
            placeholder="Cari nama menu..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-11 rounded-full bg-card pl-10"
          />
        </div>
      </div>

      <p className="text-sm text-muted-foreground" aria-live="polite">
        {`Menampilkan ${filtered.length} menu · ${available} tersedia · ${filtered.length - available} tidak tersedia`}
      </p>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-border bg-card p-12 text-center">
          <p className="text-muted-foreground">Menu yang kamu cari tidak ditemukan.</p>
          <Button
            variant="outline"
            className="rounded-full"
            onClick={() => {
              setQuery('')
              setCategory('all')
            }}
          >
            <X aria-hidden="true" />
            Reset filter
          </Button>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  )
}
