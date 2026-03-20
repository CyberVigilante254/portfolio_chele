'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

// All your project data lives here — easy to update later
const projects = [
  {
    num: '01',
    featured: true,
    icon: '🏆',
    iconBg: 'rgba(232,255,71,0.12)',
    title: 'Tournex',
    desc: 'An esports tournament platform that simplifies how competitive gaming events are created, managed, and monetized. Building a scalable ecosystem for players and organizers, with integrations like prize pools, sponsorships, and betting systems.',
    tags: [
      { label: 'Esports', style: { background: 'rgba(232,255,71,0.1)', color: 'var(--accent)' } },
      { label: 'Platform', style: { background: 'rgba(71,200,255,0.1)', color: 'var(--accent3)' } },
      { label: 'Monetization', style: { background: 'rgba(71,255,150,0.1)', color: '#47ff96' } },
    ],
    href: '#',
    span: 'lg:col-span-8',
  },
  {
    num: '02',
    featured: false,
    icon: '📱',
    iconBg: 'rgba(255,71,71,0.12)',
    title: 'Bail Call App',
    desc: 'A React Native app simulating realistic incoming calls. Deep dive into mobile dev, state management, and real-time interaction design.',
    tags: [
      { label: 'React Native', style: { background: 'rgba(255,71,71,0.1)', color: 'var(--accent2)' } },
      { label: 'Mobile', style: { background: 'rgba(232,255,71,0.1)', color: 'var(--accent)' } },
    ],
    href: '#',
    span: 'lg:col-span-4',
  },
  {
    num: '03',
    featured: false,
    icon: '📍',
    iconBg: 'rgba(71,200,255,0.12)',
    title: 'Okolea',
    desc: 'A location-based platform connecting people to nearby services and opportunities — solving everyday accessibility challenges.',
    tags: [
      { label: 'Location Tech', style: { background: 'rgba(71,200,255,0.1)', color: 'var(--accent3)' } },
      { label: 'Discovery', style: { background: 'rgba(71,255,150,0.1)', color: '#47ff96' } },
    ],
    href: '#',
    span: 'lg:col-span-4',
  },
  {
    num: '04',
    featured: false,
    icon: '🛡️',
    iconBg: 'rgba(71,255,150,0.12)',
    title: 'SafeStep',
    desc: 'A safety-focused solution with location tracking, alerts, and rapid response mechanisms to enhance personal security.',
    tags: [
      { label: 'Safety', style: { background: 'rgba(71,255,150,0.1)', color: '#47ff96' } },
      { label: 'Real-time', style: { background: 'rgba(255,71,71,0.1)', color: 'var(--accent2)' } },
    ],
    href: '#',
    span: 'lg:col-span-4',
  },
  {
    num: '05',
    featured: false,
    icon: '🤖',
    iconBg: 'rgba(160,71,255,0.12)',
    title: 'Data & Automation',
    desc: 'Python-based projects in web scraping, data cleaning, and workflow automation — extracting insights and eliminating manual processes.',
    tags: [
      { label: 'Python', style: { background: 'rgba(160,71,255,0.1)', color: '#a047ff' } },
      { label: 'Automation', style: { background: 'rgba(232,255,71,0.1)', color: 'var(--accent)' } },
    ],
    href: '#',
    span: 'lg:col-span-4',
  },
]

// ---- Individual card component ----
// Each card gets its own useInView so they animate
// independently as you scroll past them
function ProjectCard({
  project,
  index,
}: {
  project: typeof projects[0]
  index: number
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.a
      ref={ref}
      href={project.href}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`group relative flex flex-col rounded-md p-8 transition-all duration-300 ${project.span}`}
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        minHeight: project.featured ? 340 : 280,
        color: 'inherit',
        textDecoration: 'none',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = 'rgba(232,255,71,0.4)'
        e.currentTarget.style.transform = 'translateY(-4px)'
        e.currentTarget.style.background = 'var(--surface2)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'var(--border)'
        e.currentTarget.style.transform = 'none'
        e.currentTarget.style.background = 'var(--surface)'
      }}
    >
      {/* Arrow that appears on hover — top right corner */}
      <span
        className="absolute top-6 right-6 text-xl transition-all duration-200"
        style={{
          color: 'var(--accent)',
          opacity: 0,
          transform: 'translate(-4px, 4px)',
        }}
        // We use a ref trick via CSS group-hover instead
      >
        ↗
      </span>

      {/* Project number */}
      <div
        className="font-mono-custom text-xs tracking-widest mb-6"
        style={{ color: 'var(--muted)' }}
      >
        {project.num}{project.featured ? ' — Featured' : ''}
      </div>

      {/* Icon */}
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-6"
        style={{ background: project.iconBg }}
      >
        {project.icon}
      </div>

      {/* Title */}
      <h3
        className="font-syne font-extrabold text-2xl mb-3"
        style={{ lineHeight: 1.1 }}
      >
        {project.title}
      </h3>

      {/* Description — flex-1 pushes tags to the bottom */}
      <p
        className="text-sm leading-loose flex-1"
        style={{ color: 'rgba(240,240,240,0.55)' }}
      >
        {project.desc}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mt-6">
        {project.tags.map(tag => (
          <span
            key={tag.label}
            className="font-mono-custom text-xs tracking-widest uppercase px-2.5 py-1.5 rounded-sm"
            style={tag.style}
          >
            {tag.label}
          </span>
        ))}
      </div>

      {/* Bottom link */}
      <div
        className="flex items-center gap-2 font-mono-custom text-xs tracking-widest uppercase mt-6 pt-6"
        style={{
          borderTop: '1px solid var(--border)',
          color: 'var(--accent)',
        }}
      >
        View Project →
      </div>
    </motion.a>
  )
}

// ---- Main Projects section ----
export default function Projects() {
  return (
    <section id="projects" className="max-w-6xl mx-auto px-12 py-24">

      {/* Section header */}
      <div
        className="flex items-center gap-3 font-mono-custom text-xs tracking-widest uppercase mb-3"
        style={{ color: 'var(--accent)' }}
      >
        <span
          style={{
            width: 30,
            height: 1,
            background: 'var(--accent)',
            display: 'inline-block',
          }}
        />
        Selected Work
      </div>
      <h2
        className="font-syne font-extrabold leading-tight mb-12"
        style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
      >
        Things I've built.
      </h2>

      {/* Asymmetric 12-column grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </section>
  )
}