import { useReveal } from '../hooks/useReveal'
import ShootingStars from './ShootingStars'

const stats = [
  { num: '2+', label: 'Tahun Pengalaman' },
  { num: '15+', label: 'Project Selesai' },
  { num: '10+', label: 'Klien Puas' },
  { num: '5+', label: 'Tech Stack' },
]

export default function About() {
  const { ref, visible } = useReveal()

  return (
    <section id="about" className="relative isolate overflow-hidden py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#F4F1EA] dark:bg-[#222019]">
      <ShootingStars count={7} />
      <div
        ref={ref}
        className={`relative z-10 max-w-6xl mx-auto transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
      >
        <p className="text-[11px] tracking-[2.5px] uppercase text-[#A87C66] font-medium mb-3">
          Tentang Saya
        </p>
        <h2 className="font-serif text-[clamp(1.65rem,8vw,2.4rem)] leading-[1.15] text-[#2A2825] dark:text-[#F0EDE8] mb-8 sm:mb-10">
          Membangun pengalaman<br />digital yang berkesan
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-start">
          <div className="space-y-4 text-[14px] sm:text-[15px] text-[#7A7570] dark:text-[#8A8680] leading-[1.8]">
            <p>
              Saya adalah seorang Frontend Developer yang berfokus pada pembuatan aplikasi web
              modern dengan user experience yang luar biasa. Dengan pengalaman di berbagai stack
              teknologi, saya mampu membangun solusi end-to-end yang scalable dan maintainable.
            </p>
            <p>
              Passion saya terletak pada persimpangan antara desain yang elegan dan kode yang
              bersih. Saya percaya bahwa produk terbaik lahir dari kolaborasi erat antara teknis
              dan estetika.
            </p>
            <p>
              Selain coding, saya aktif berkontribusi pada komunitas developer lokal dan terus
              belajar teknologi terbaru untuk menghadirkan solusi yang relevan.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {stats.map(({ num, label }) => (
              <div
                key={label}
                className="bg-white dark:bg-[#242220] border border-[rgba(42,40,37,0.08)] dark:border-[rgba(240,237,232,0.08)] rounded-xl p-4 sm:p-5"
              >
                <div className="text-[1.6rem] sm:text-[2rem] font-semibold text-[#4A5D4E] leading-none">{num}</div>
                <div className="text-xs text-[#7A7570] dark:text-[#8A8680] mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
