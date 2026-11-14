'use client'

import { Minus, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { MAX_QTY_PER_ITEM } from './cart-provider'
import { cn } from '@/lib/utils'

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  label,
  size = 'default',
}: {
  value: number
  onChange: (value: number) => void
  min?: number
  label: string
  size?: 'default' | 'lg'
}) {
  const btn = size === 'lg' ? 'icon-lg' : 'icon-sm'
  return (
    <div
      className={cn('inline-flex items-center gap-1 rounded-full border border-border bg-card p-1', size === 'lg' && 'p-1.5')}
      role="group"
      aria-label={`Jumlah ${label}`}
    >
      <Button
        variant="ghost"
        size={btn}
        className="rounded-full"
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label={`Kurangi ${label}`}
      >
        <Minus aria-hidden="true" />
      </Button>
      <span className={cn('min-w-8 text-center text-sm font-semibold tabular-nums', size === 'lg' && 'min-w-10 text-base')} aria-live="polite">
        {value}
      </span>
      <Button
        variant="ghost"
        size={btn}
        className="rounded-full"
        onClick={() => onChange(value + 1)}
        disabled={value >= MAX_QTY_PER_ITEM}
        aria-label={`Tambah ${label}`}
      >
        <Plus aria-hidden="true" />
      </Button>
    </div>
  )
}
