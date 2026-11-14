import Link from 'next/link'
import { Coffee } from 'lucide-react'
import { CAFE } from '@/lib/config'
import { cn } from '@/lib/utils'

export function Logo({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <Link href="/" className={cn('flex items-center gap-2.5', className)} aria-label={`${CAFE.fullName} - Beranda`}>
      <span
        className={cn(
          'flex size-9 items-center justify-center rounded-full',
          inverted ? 'bg-sidebar-primary text-sidebar-primary-foreground' : 'bg-primary text-primary-foreground',
        )}
      >
        <Coffee className="size-4.5" aria-hidden="true" />
      </span>
      <span className="flex flex-col leading-none">
        <span className={cn('font-heading text-base font-semibold', inverted && 'text-sidebar-foreground')}>
          {CAFE.name}
        </span>
        <span className={cn('text-[11px] tracking-wide', inverted ? 'text-sidebar-foreground/60' : 'text-muted-foreground')}>
          Sederhana
        </span>
      </span>
    </Link>
  )
}
