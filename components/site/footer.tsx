import Link from 'next/link'
import { MapPin, Phone, Clock } from 'lucide-react'
import { Logo } from './logo'
import { CAFE } from '@/lib/config'

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-[1.4fr_1fr_1.2fr] md:px-6">
        <div className="flex flex-col gap-4">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            {CAFE.fullName} menyajikan kopi racikan barista dan hidangan rumahan dalam suasana yang tenang dan hangat.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold">Navigasi</h2>
          <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
            <li><Link className="transition-colors hover:text-foreground" href="/">Home</Link></li>
            <li><Link className="transition-colors hover:text-foreground" href="/menu">Menu</Link></li>
            <li><Link className="transition-colors hover:text-foreground" href="/#about">About</Link></li>
            <li><Link className="transition-colors hover:text-foreground" href="/#contact">Contact</Link></li>
            <li><Link className="transition-colors hover:text-foreground" href="/cart">Keranjang</Link></li>
          </ul>
        </div>
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold">Kontak</h2>
          <ul className="flex flex-col gap-3 text-sm text-muted-foreground">
            <li className="flex gap-2.5"><MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />{CAFE.address}</li>
            <li className="flex gap-2.5"><Phone className="mt-0.5 size-4 shrink-0" aria-hidden="true" />{CAFE.phoneDisplay}</li>
            <li className="flex gap-2.5">
              <Clock className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>{CAFE.hours.map((h) => `${h.day}: ${h.time}`).join(' | ')}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-muted-foreground md:px-6">
          {`© ${new Date().getFullYear()} ${CAFE.fullName}. Semua hak dilindungi.`}
        </p>
      </div>
    </footer>
  )
}
