import { Leaf, Wallet, HeartHandshake, Sofa } from 'lucide-react'

const REASONS = [
  { icon: Leaf, title: 'Bahan Berkualitas', text: 'Biji kopi lokal pilihan, susu segar, dan bahan makanan yang dipilih setiap hari.' },
  { icon: Wallet, title: 'Harga Terjangkau', text: 'Rasa premium dengan harga yang bersahabat untuk dinikmati setiap hari.' },
  { icon: HeartHandshake, title: 'Pelayanan Ramah', text: 'Barista dan staf kami siap membantu memilih menu yang sesuai seleramu.' },
  { icon: Sofa, title: 'Suasana Nyaman', text: 'Ruang yang tenang dan hangat, cocok untuk bekerja maupun bersantai.' },
]

export function WhyChooseUs() {
  return (
    <section className="bg-primary py-16 text-primary-foreground md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 md:px-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="text-xs font-semibold tracking-[0.18em] text-secondary uppercase">Kenapa Kami</span>
          <h2 className="text-3xl font-semibold md:text-4xl">Alasan pelanggan selalu kembali</h2>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="flex flex-col gap-4 rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 p-6 transition-colors hover:bg-primary-foreground/10"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="text-sm leading-relaxed text-primary-foreground/75">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
