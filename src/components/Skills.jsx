import { useReveal } from '../hooks/useReveal'
import ShootingStars from './ShootingStars'

const skillGroups = [
  {
    title: 'Frontend',
    color: '#4A5D4E',
    skills: ['React.js / Next.js', 'Tailwind CSS', 'JavaScript / TypeScript', 'HTML5 / CSS3'],
  },
  {
    title: 'Backend',
    color: '#A87C66',
    skills: ['Node.js / Express', 'Laravel / PHP', 'REST API Design', 'Authentication & Authorization'],
  },
  {
    title: 'Database',
    color: '#7A7570',
    skills: ['MySQL / PostgreSQL', 'MongoDB'],
  },
  {
    title: 'Tools',
    color: '#6B7280',
    skills: ['Git / GitHub', 'Figma', 'VS Code', 'Postman'],
  },
]

export default function Skills() {
  const { ref, visible } = useReveal()

  return (
    <section id="skills" className="relative isolate overflow-hidden py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#F4F1EA] dark:bg-[#222019]">
      <ShootingStars count={7} />
      <div
        ref={ref}
        className={`relative z-10 max-w-6xl mx-auto transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
      >
        <p className="text-[11px] tracking-[2.5px] uppercase text-[#A87C66] font-medium mb-3">
          Keahlian
        </p>
        <h2 className="font-serif text-[clamp(1.65rem,8vw,2.4rem)] leading-[1.15] text-[#2A2825] dark:text-[#F0EDE8] mb-8">
          Tech stack yang saya kuasai
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {skillGroups.map(({ title, color, skills }) => (
            <div
              key={title}
              className="bg-white dark:bg-[#242220] border border-[rgba(42,40,37,0.08)] dark:border-[rgba(240,237,232,0.08)] rounded-xl p-5 sm:p-6"
            >
              <p
                className="text-[11px] tracking-[1.5px] uppercase font-semibold mb-4"
                style={{ color }}
              >
                {title}
              </p>
              <ul className="space-y-2">
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-start gap-2.5 text-[13px] leading-relaxed text-[#2A2825] dark:text-[#F0EDE8]"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: color }}
                    />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
