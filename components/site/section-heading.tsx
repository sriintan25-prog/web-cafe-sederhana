import { cn } from '@/lib/utils'

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  align = 'left',
}: {
  eyebrow?: string
  title: string
  description?: string
  className?: string
  align?: 'left' | 'center'
}) {
  return (
    <div className={cn('flex flex-col gap-3', align === 'center' && 'items-center text-center', className)}>
      {eyebrow && <span className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">{eyebrow}</span>}
      <h2 className="text-3xl font-semibold md:text-4xl">{title}</h2>
      {description && <p className="max-w-xl leading-relaxed text-muted-foreground">{description}</p>}
    </div>
  )
}
