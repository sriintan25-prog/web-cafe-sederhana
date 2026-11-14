import Image from 'next/image'
import { SectionHeading } from '@/components/site/section-heading'

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2 md:gap-16 md:px-6">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-[0_20px_50px_-24px_rgba(43,33,24,0.35)]">
          <Image
            src="/images/interior.png"
            alt="Interior Web Cafe dengan meja kayu, tanaman hijau, dan cahaya alami dari jendela besar"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-6">
          <SectionHeading
            eyebrow="Tentang Kami"
            title="Ruang tenang untuk kopi dan cerita"
          />
          <p className="leading-relaxed text-muted-foreground">
            Berawal dari kedai kecil di sudut kota pada 2019, Web Cafe tumbuh menjadi tempat favorit untuk bekerja,
            bertemu teman, atau sekadar menikmati sore. Kami memanggang biji kopi sendiri setiap minggu agar rasanya
            selalu segar.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            Interior berwarna hangat, cahaya alami, dan musik yang lembut kami rancang agar setiap kunjungan terasa
            seperti pulang ke rumah.
          </p>
          <dl className="grid grid-cols-3 gap-4 border-t border-border pt-6">
            <div>
              <dt className="text-xs text-muted-foreground">Biji kopi</dt>
              <dd className="font-heading text-lg font-semibold">Nusantara</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Kapasitas</dt>
              <dd className="font-heading text-lg font-semibold">60 kursi</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Wi-Fi</dt>
              <dd className="font-heading text-lg font-semibold">Gratis</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
