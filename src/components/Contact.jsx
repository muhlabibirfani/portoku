import { useReveal } from '../hooks/useReveal'
import ShootingStars from './ShootingStars'

const contacts = [
  {
    name: 'WhatsApp',
    value: '+62 882 3573 3204',
    href: 'https://wa.me/6288235733204',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4A5D4E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
      </svg>
    ),
  },
  {
    name: 'Email',
    value: 'muhammadlabibirfani12@gmail.com',
    href: 'mailto:muhammadlabibirfani12@gmail.com',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4A5D4E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
  },
  {
    name: 'GitHub',
    value: '@mlabibirfani',
    href: 'https://github.com/mlabibirfani',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4A5D4E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
      </svg>
    ),
  },
]

export default function Contact() {
  const { ref, visible } = useReveal()

  return (
    <section id="contact" className="relative isolate overflow-hidden py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#FAFAFA] dark:bg-[#1A1815]">
      <ShootingStars count={10} />
      <div
        ref={ref}
        className={`relative z-10 max-w-[820px] mx-auto text-center transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
      >
        <p className="text-[11px] tracking-[2.5px] uppercase text-[#A87C66] font-medium mb-3">
          Kontak
        </p>
        <h2 className="font-serif text-[clamp(1.65rem,8vw,2.4rem)] leading-[1.15] text-[#2A2825] dark:text-[#F0EDE8] mb-4">
          Mari berkolaborasi
        </h2>
        <p className="text-[14px] sm:text-[15px] text-[#7A7570] dark:text-[#8A8680] leading-[1.8] mb-8 sm:mb-10">
          Terbuka untuk peluang kerja, proyek freelance, atau sekadar ngobrol soal teknologi.
          Jangan ragu untuk menghubungi saya!
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-8">
          {contacts.map(({ name, value, href, icon }) => (
            <a
              key={name}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="glass-contact-card group min-w-0 bg-white/48 dark:bg-[#242220]/48 backdrop-blur-[10px] border border-[rgba(42,40,37,0.14)] dark:border-[rgba(240,237,232,0.14)] rounded-xl px-4 py-5 sm:py-6 text-[#2A2825] dark:text-[#F0EDE8] no-underline transition-all duration-300 hover:bg-white/64 dark:hover:bg-[#242220]/64 hover:border-[#4A5D4E]/70 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(42,40,37,0.1)] flex min-h-[132px] sm:min-h-[148px] flex-col items-center justify-center"
            >
              <div className="mb-3 flex h-8 items-center justify-center">{icon}</div>
              <div className="text-xs font-semibold text-[#2A2825] dark:text-[#F0EDE8] mb-0.5">{name}</div>
              <div className="max-w-full text-[11px] leading-relaxed text-[#7A7570] dark:text-[#8A8680] break-words [overflow-wrap:anywhere]">{value}</div>
            </a>
          ))}
        </div>

        <a
          href="mailto:muhammadlabibirfani12@gmail.com"
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-[#4A5D4E] hover:bg-[#3d4f41] text-white px-7 py-3 rounded-[10px] text-sm font-medium transition-all hover:-translate-y-px no-underline"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
            <polyline points="22,6 12,13 2,6"/>
          </svg>
          Kirim Pesan
        </a>
      </div>
    </section>
  )
}
