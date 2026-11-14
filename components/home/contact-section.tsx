import { MapPin, Phone, Clock, MessageCircle } from 'lucide-react'
import { SectionHeading } from '@/components/site/section-heading'
import { buttonVariants } from '@/components/ui/button'
import { CAFE, whatsappLink } from '@/lib/config'
import { cn } from '@/lib/utils'

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-20 py-16 md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 md:px-6">
        <SectionHeading
          eyebrow="Kontak"
          title="Mampir atau hubungi kami"
          description="Kami senang menyambutmu. Untuk pemesanan dalam jumlah besar atau reservasi, hubungi kami lewat WhatsApp."
        />
        <div className="grid gap-5 md:grid-cols-3">
          <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6">
            <MapPin className="size-5 text-primary" aria-hidden="true" />
            <h3 className="font-semibold">Alamat</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{CAFE.address}</p>
          </div>
          <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6">
            <Clock className="size-5 text-primary" aria-hidden="true" />
            <h3 className="font-semibold">Jam Operasional</h3>
            <ul className="flex flex-col gap-1 text-sm text-muted-foreground">
              {CAFE.hours.map((h) => (
                <li key={h.day} className="flex justify-between gap-4">
                  <span>{h.day}</span>
                  <span className="font-medium text-foreground">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6">
            <Phone className="size-5 text-primary" aria-hidden="true" />
            <h3 className="font-semibold">Telepon & WhatsApp</h3>
            <p className="text-sm text-muted-foreground">{CAFE.phoneDisplay}</p>
            <a
              href={whatsappLink('Halo Web Cafe, saya ingin bertanya.')}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants(), 'mt-auto h-10 w-fit rounded-full px-5')}
            >
              <MessageCircle aria-hidden="true" />
              Chat WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
