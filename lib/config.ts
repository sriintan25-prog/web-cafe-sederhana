// Edit this file (or set NEXT_PUBLIC_WHATSAPP_NUMBER) to change cafe details.
export const CAFE = {
  name: 'Web Cafe',
  fullName: 'Web Cafe Sederhana',
  tagline: 'Kopi, cerita, dan rasa yang hangat.',
  address: 'Jl. Kenanga No. 12, Bandung, Jawa Barat 40115',
  phoneDisplay: '+62 812-3456-7890',
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '6281234567890',
  email: 'halo@webcafe.id',
  hours: [
    { day: 'Senin - Jumat', time: '07.00 - 22.00' },
    { day: 'Sabtu - Minggu', time: '08.00 - 23.00' },
  ],
} as const

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${CAFE.whatsappNumber}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}
