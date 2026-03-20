'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const skills = [
  'React Native',
  'Python',
  'JavaScript',
  'Web Scraping',
  'Linux',
  'Cybersecurity',
  'UI/UX Design',
  'Data Pipelines',
  'Workflow Automation',
  'Systems Thinking',
]

const pillars = [
  {
    icon: '⚡',
    title: 'Bias Toward Action',
    text: 'Ideas mean nothing without execution. I prioritize shipping, testing, and refining over endless planning cycles.',
  },
  {
    icon: '🔗',
    title: 'Tech Meets Business',
    text: 'Every solution bridges technical implementation and real business impact — making things valuable, not just functional.',
  },
  {
    icon: '🧠',
    title: 'Learn by Execution',
    text: 'Mastering engineering principles through building — not surface-level implementations. Depth over breadth.',
  },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="about"
      ref={ref}
      className="max-w-6xl mx-auto px-12 py-24"
    >
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div
          className="flex items-center gap-3 font-mono-custom text-xs tracking-widest uppercase mb-3"
          style={{ color: 'var(--accent)' }}
        >
          {/* Decorative line before the label */}
          <span
            style={{
              width: 30,
              height: 1,
              background: 'var(--accent)',
              display: 'inline-block',
            }}
          />
          About me
        </div>
        <h2
          className="font-syne font-extrabold leading-tight"
          style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
        >
          I build things that<br />actually work.
        </h2>
      </motion.div>

      {/* Two column grid */}
      <div
        className="grid mt-12 gap-20"
        style={{ gridTemplateColumns: '1fr 1.4fr' }}
      >

        {/* LEFT — Bio + skill tags */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p
            className="leading-loose text-base"
            style={{ color: 'rgba(240,240,240,0.65)' }}
          >
            I'm a builder driven by curiosity, adaptability, and a bias toward
            action. My approach prioritizes real-world execution — shipping,
            testing, and iterating fast.
          </p>
          <p
            className="leading-loose text-base mt-5"
            style={{ color: 'rgba(240,240,240,0.65)' }}
          >
            I operate at the intersection of engineering and business impact,
            ensuring every solution is not just functional, but genuinely
            valuable.
          </p>

          {/* Skill tags */}
          <div className="flex flex-wrap gap-2 mt-8">
            {skills.map(skill => (
              <span
                key={skill}
                className="font-mono-custom text-xs tracking-wide px-3 py-2 rounded-sm transition-all duration-200"
                style={{ border: '1px solid var(--border)', color: 'var(--muted)' }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'var(--accent)'
                  e.currentTarget.style.color = 'var(--accent)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--border)'
                  e.currentTarget.style.color = 'var(--muted)'
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>

        {/* RIGHT — Philosophy pillars */}
        <motion.div
          className="flex flex-col gap-5"
          initial={{ opacity: 0, x: 20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.35 }}
        >
          {pillars.map(pillar => (
            <div
              key={pillar.title}
              className="p-6 rounded relative overflow-hidden transition-all duration-200"
              style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(232,255,71,0.4)')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
            >
              {/* Accent left border line */}
              <div
                className="absolute left-0 top-0 bottom-0"
                style={{ width: 3, background: 'var(--accent)' }}
              />
              <div className="text-2xl mb-3">{pillar.icon}</div>
              <div className="font-syne font-bold text-base mb-2">{pillar.title}</div>
              <div
                className="text-sm leading-relaxed"
                style={{ color: 'var(--muted)' }}
              >
                {pillar.text}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}