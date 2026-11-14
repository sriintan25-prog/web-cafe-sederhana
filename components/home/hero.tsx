import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Star } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-10 pb-16 md:grid-cols-2 md:gap-12 md:px-6 md:pt-16 md:pb-24">
      <div className="flex flex-col gap-6">
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground">
          <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
          Buka setiap hari mulai pukul 07.00
        </span>
        <h1 className="text-4xl leading-[1.1] font-semibold md:text-5xl lg:text-[3.5rem]">
          Nikmati Setiap Momen, <span className="text-primary">Satu Cangkir Kopi.</span>
        </h1>
        <p className="max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
          Kopi dari biji pilihan nusantara, diseduh dengan sepenuh hati oleh barista kami. Ditemani hidangan hangat dan
          suasana yang membuatmu betah berlama-lama.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/menu" className={cn(buttonVariants({ size: 'lg' }), 'h-12 rounded-full px-6 text-base')}>
            Pesan Sekarang
            <ArrowRight aria-hidden="true" />
          </Link>
          <Link
            href="/menu"
            className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'h-12 rounded-full bg-card px-6 text-base')}
          >
            Lihat Menu
          </Link>
        </div>
        <dl className="flex gap-8 pt-2">
          <div>
            <dt className="text-xs text-muted-foreground">Menu pilihan</dt>
            <dd className="font-heading text-2xl font-semibold">16+</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Rating pelanggan</dt>
            <dd className="flex items-center gap-1 font-heading text-2xl font-semibold">
              4.9 <Star className="size-4 fill-secondary text-secondary" aria-hidden="true" />
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Sejak</dt>
            <dd className="font-heading text-2xl font-semibold">2019</dd>
          </div>
        </dl>
      </div>
      <div className="relative">
        <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-secondary/40" aria-hidden="true" />
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[0_20px_50px_-20px_rgba(43,33,24,0.35)] md:aspect-square">
          <Image
            src="/images/hero.png"
            alt="Secangkir latte dengan latte art, croissant, dan kue cokelat di atas meja kayu"
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  )
}
