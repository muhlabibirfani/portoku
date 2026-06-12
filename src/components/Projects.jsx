import { useReveal } from '../hooks/useReveal'
import ShootingStars from './ShootingStars'

const projects = [
  {
    year: '2026',
    role: 'Full-Stack Dev',
    title: 'Porftfolio Website',
    desc: 'website portfolio pribadi yang menampilkan proyek-proyek terbaik dengan desain modern, responsif, dan pengalaman pengguna yang menarik.',
    stack: ['React.js', 'Node.js', 'HTML', 'Tailwind CSS'],
    github: 'https://github.com/muhlabibirfani/portoku.git',
    demo: 'https://muhlabib.vercel.app/',
  },
  {
    year: '2024',
    role: 'Frontend Dev',
    title: 'Website Penyewaan iPhone',
    desc: 'Sebuah website e-commerce untuk penyewaan iPhone dengan fitur katalog produk, sistem pemesanan, dan pembayaran online yang aman.',
    stack: ['PHP', 'MySQL', 'Bootstrap'],
  },
  {
    year: '2026',
    role: 'Backend Developer',
    title: 'Creaont - Platform Penyedia Layanan Design',
    desc: 'Creaont adalah platform yang menghubungkan desainer grafis dengan klien yang membutuhkan layanan desain, menyediakan fitur pencarian, portofolio, dan sistem pemesanan yang efisien.',
    stack: ['Laravel', 'Dart', 'MySQL', 'Flutter'],
  },
  {
    year: '2026',
    role: 'Frontend Dev',
    title: 'DoKu - Tools PDF Offline',
    desc: 'DoKu adalah aplikasi android yang memungkinkan pengguna untuk mengelola, mengedit, dan mengonversi file PDF secara offline dengan fitur-fitur seperti penggabungan, pemisahan, dan penandatanganan digital.',
    stack: ['Flutter', 'Dart',],
  },
]

const GithubIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
  </svg>
)

const DemoIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
    <polyline points="15 3 21 3 21 9"/>
    <line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
)

function ProjectCard({ project }) {
  return (
    <div className="group bg-white dark:bg-[#242220] border border-[rgba(42,40,37,0.08)] dark:border-[rgba(240,237,232,0.08)] rounded-2xl sm:rounded-[20px] p-5 sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_2px_20px_rgba(42,40,37,0.08)] relative overflow-hidden">
      {/* top accent line */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#4A5D4E] to-[#A87C66] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="flex flex-col gap-2 sm:flex-row sm:justify-between sm:items-start mb-4">
        <span className="text-[11px] text-[#A87C66] font-medium tracking-wide">{project.year}</span>
        <span className="w-fit text-[11px] bg-[#F4F1EA] dark:bg-[#2E2B26] text-[#7A7570] dark:text-[#8A8680] px-3 py-1 rounded-full border border-[rgba(42,40,37,0.08)] dark:border-[rgba(240,237,232,0.08)]">
          {project.role}
        </span>
      </div>

      <h3 className="text-[1.1rem] font-semibold text-[#2A2825] dark:text-[#F0EDE8] mb-2 leading-tight">
        {project.title}
      </h3>
      <p className="text-[13px] text-[#7A7570] dark:text-[#8A8680] leading-[1.7] mb-5">
        {project.desc}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="text-[11px] px-2.5 py-1 rounded-md bg-[#F4F1EA] dark:bg-[#2E2B26] text-[#7A7570] dark:text-[#8A8680] border border-[rgba(42,40,37,0.08)] dark:border-[rgba(240,237,232,0.08)] font-medium"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        {project.github && (
          <a
            href={project.github}
            className="inline-flex items-center gap-1.5 text-xs text-[#4A5D4E] border border-[rgba(42,40,37,0.08)] dark:border-[rgba(240,237,232,0.08)] px-3 py-1.5 rounded-lg hover:border-[#4A5D4E] hover:bg-[#F4F1EA] dark:hover:bg-[#2E2B26] transition-all no-underline"
          >
            <GithubIcon /> GitHub
          </a>
        )}
        {project.demo && (
          <a
            href={project.demo}
            className="inline-flex items-center gap-1.5 text-xs text-[#4A5D4E] border border-[rgba(42,40,37,0.08)] dark:border-[rgba(240,237,232,0.08)] px-3 py-1.5 rounded-lg hover:border-[#4A5D4E] hover:bg-[#F4F1EA] dark:hover:bg-[#2E2B26] transition-all no-underline"
          >
            <DemoIcon /> Demo
          </a>
        )}
      </div>
    </div>
  )
}

export default function Projects() {
  const { ref, visible } = useReveal()

  return (
    <section id="projects" className="relative isolate overflow-hidden py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#FAFAFA] dark:bg-[#1A1815]">
      <ShootingStars count={8} />
      <div
        ref={ref}
        className={`relative z-10 max-w-6xl mx-auto transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
      >
        <p className="text-[11px] tracking-[2.5px] uppercase text-[#A87C66] font-medium mb-3">
          Portfolio
        </p>
        <h2 className="font-serif text-[clamp(1.65rem,8vw,2.4rem)] leading-[1.15] text-[#2A2825] dark:text-[#F0EDE8] mb-8">
          Project pilihan
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
