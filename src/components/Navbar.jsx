export default function Navbar({ dark, setDark }) {
  const links = ['about', 'projects', 'skills', 'contact']

  const handleScroll = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[rgba(250,250,250,0.85)] dark:bg-[rgba(26,24,21,0.85)] backdrop-blur-md border-b border-[rgba(42,40,37,0.08)] dark:border-[rgba(240,237,232,0.08)] px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="max-w-6xl mx-auto flex min-h-[60px] items-center justify-between gap-3">
        <a
          href="#hero"
          onClick={(e) => { e.preventDefault(); handleScroll('hero') }}
          className="shrink-0 font-semibold text-[14px] sm:text-[15px] tracking-tight text-[#2A2825] dark:text-[#F0EDE8] no-underline"
        >
          Labib Irfani
        </a>

        <div className="flex min-w-0 items-center gap-2 overflow-x-auto py-2 sm:gap-5 sm:overflow-visible">
          {links.map((link) => (
            <button
              key={link}
              onClick={() => handleScroll(link)}
              className="shrink-0 text-[12px] sm:text-[13px] text-[#7A7570] dark:text-[#8A8680] hover:text-[#2A2825] dark:hover:text-[#F0EDE8] transition-colors capitalize bg-transparent border-none cursor-pointer px-1"
            >
              {link}
            </button>
          ))}
          <button
            onClick={() => setDark(!dark)}
            className="shrink-0 border border-[rgba(42,40,37,0.08)] dark:border-[rgba(240,237,232,0.08)] rounded-lg px-2.5 sm:px-3 py-1.5 text-sm text-[#7A7570] dark:text-[#8A8680] hover:border-[#A87C66] hover:text-[#A87C66] transition-all cursor-pointer bg-transparent"
          >
            {dark ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    </nav>
  )
}
