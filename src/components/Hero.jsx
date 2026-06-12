import foto from '../assets/foto.jpg'
import ShootingStars from './ShootingStars'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate overflow-hidden min-h-screen flex items-center bg-[#FAFAFA] dark:bg-[#1A1815] px-4 sm:px-6 lg:px-8 pt-[calc(4.5rem+60px)] sm:pt-[calc(5rem+60px)] pb-14 sm:pb-20"
    >
      <ShootingStars count={10} />
      <div className="relative z-10 max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(240px,300px)] gap-8 sm:gap-12 lg:gap-16 items-center">

          {/* TEXT */}
          <div className="min-w-0 text-center md:text-left">
            {/* Badge */}
            <div className="inline-flex max-w-full items-center gap-2 bg-[#F4F1EA] dark:bg-[#222019] border border-[rgba(42,40,37,0.08)] dark:border-[rgba(240,237,232,0.08)] px-3 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs text-[#7A7570] dark:text-[#8A8680] mb-6 opacity-0 animate-[fadeUp_0.6s_0.15s_ease_forwards]">
              <span className="w-[7px] h-[7px] rounded-full bg-[#4A9B6B] animate-[pulseDot_2s_ease_infinite]" />
              Available for opportunities
            </div>

            <p className="text-xs tracking-[2px] uppercase text-[#A87C66] font-medium mb-4 opacity-0 animate-[fadeUp_0.6s_0.1s_ease_forwards]">
              Frontend Developer
            </p>

            <h1 className="font-serif text-[clamp(2.35rem,13vw,4.2rem)] leading-[1.08] tracking-tight text-[#2A2825] dark:text-[#F0EDE8] mb-4 opacity-0 animate-[fadeUp_0.6s_0.2s_ease_forwards]">
              M. Labib<br />Irfani
            </h1>

            <p className="text-[clamp(1rem,2vw,1.2rem)] text-[#4A5D4E] font-medium mb-6 opacity-0 animate-[fadeUp_0.6s_0.3s_ease_forwards]">
              Frontend Developer & Full-Stack Enthusiast
            </p>

            <p className="text-[14px] sm:text-[15px] text-[#7A7570] dark:text-[#8A8680] max-w-[480px] mx-auto md:mx-0 leading-[1.8] mb-8 sm:mb-10 opacity-0 animate-[fadeUp_0.6s_0.4s_ease_forwards]">
              Saya membangun antarmuka web yang cepat, elegan, dan berorientasi pengguna —
              menggabungkan estetika desain dengan ketepatan teknis untuk menciptakan produk digital
              yang berkesan.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 sm:flex-wrap justify-center md:justify-start opacity-0 animate-[fadeUp_0.6s_0.5s_ease_forwards]">
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-[#4A5D4E] hover:bg-[#3d4f41] text-white px-7 py-3 rounded-[10px] text-sm font-medium transition-all hover:-translate-y-px no-underline"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                Contact Me
              </a>
              <a
                href="#projects"
                onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-transparent text-[#2A2825] dark:text-[#F0EDE8] px-7 py-3 rounded-[10px] text-sm font-medium border border-[rgba(42,40,37,0.12)] dark:border-[rgba(240,237,232,0.12)] hover:border-[#A87C66] hover:text-[#A87C66] transition-all hover:-translate-y-px no-underline"
              >
                View Projects
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
              </a>
            </div>
          </div>

          {/* PHOTO */}
          <div className="relative z-10 flex justify-center order-first md:order-last opacity-0 animate-[fadeUp_0.6s_0.3s_ease_forwards]">
            <img
              src={foto}
              alt="Foto Profil M. Labib Irfani"
              className="relative z-10 w-[176px] h-[176px] sm:w-[220px] sm:h-[220px] md:w-[280px] md:h-[280px] rounded-full object-cover object-top border-4 border-[#E6DFD3] shadow-[0_8px_40px_rgba(42,40,37,0.12)]"
            />
          </div>

        </div>
      </div>
    </section>
  )
}
