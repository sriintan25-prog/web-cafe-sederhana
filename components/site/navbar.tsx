'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, ShoppingBag } from 'lucide-react'
import { Logo } from './logo'
import { useCart } from '@/components/cart/cart-provider'
import { buttonVariants, Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/menu', label: 'Menu' },
  { href: '/#about', label: 'About' },
  { href: '/#contact', label: 'Contact' },
]

export function Navbar() {
  const pathname = usePathname()
  const { totalQuantity, hydrated } = useCart()
  const [open, setOpen] = useState(false)

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : !href.includes('#') && pathname.startsWith(href)

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 md:px-6" aria-label="Navigasi utama">
        <Logo />

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  'rounded-full px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-foreground',
                  isActive(link.href) ? 'text-foreground' : 'text-muted-foreground',
                )}
                aria-current={isActive(link.href) ? 'page' : undefined}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="/cart"
            className={cn(buttonVariants({ variant: 'ghost', size: 'icon-lg' }), 'relative rounded-full')}
            aria-label={`Keranjang, ${hydrated ? totalQuantity : 0} item`}
          >
            <ShoppingBag className="size-5" aria-hidden="true" />
            {hydrated && totalQuantity > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[11px] font-semibold text-primary-foreground">
                {totalQuantity > 99 ? '99+' : totalQuantity}
              </span>
            )}
          </Link>
          <Link
            href="/menu"
            className={cn(buttonVariants({ size: 'lg' }), 'hidden h-10 rounded-full px-5 sm:inline-flex')}
          >
            Pesan Sekarang
          </Link>
          <Button
            variant="ghost"
            size="icon-lg"
            className="rounded-full md:hidden"
            onClick={() => setOpen(true)}
            aria-label="Buka menu navigasi"
          >
            <Menu className="size-5" aria-hidden="true" />
          </Button>
        </div>
      </nav>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" className="bg-background">
          <SheetHeader>
            <SheetTitle className="sr-only">Menu navigasi</SheetTitle>
            <Logo />
          </SheetHeader>
          <ul className="flex flex-col gap-1 px-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'block rounded-xl px-4 py-3 text-base font-medium transition-colors hover:bg-accent',
                    isActive(link.href) ? 'bg-accent text-foreground' : 'text-muted-foreground',
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-col gap-2 p-4">
            <Link
              href="/cart"
              onClick={() => setOpen(false)}
              className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'h-11 rounded-full')}
            >
              Keranjang ({hydrated ? totalQuantity : 0})
            </Link>
            <Link
              href="/menu"
              onClick={() => setOpen(false)}
              className={cn(buttonVariants({ size: 'lg' }), 'h-11 rounded-full')}
            >
              Pesan Sekarang
            </Link>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  )
}
