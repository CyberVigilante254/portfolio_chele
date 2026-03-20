'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const links = [
  { label: 'Send a Message', href: 'mailto:hello@youremail.com', primary: true },
  { label: 'GitHub', href: 'https://github.com/yourusername', primary: false },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/yourusername', primary: false },
  { label: 'Twitter / X', href: 'https://twitter.com/yourusername', primary: false },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="contact" ref={ref} className="max-w-6xl mx-auto px-12 py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="relative rounded-lg text-center overflow-hidden px-12 py-20"
        style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
      >
        <div className="absolute pointer-events-none" style={{ width: 600, height: 600, background: 'radial-gradient(circle, rgba(232,255,71,0.05) 0%, transparent 70%)', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />
        <div className="relative">
          <div className="flex items-center justify-center gap-3 font-mono-custom text-xs tracking-widest uppercase mb-4" style={{ color: 'var(--accent)' }}>
            <span style={{ width: 30, height: 1, background: 'var(--accent)', display: 'inline-block' }} />
            Let's connect
          </div>
          <h2 className="font-syne font-extrabold leading-none mb-6" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
            Got an idea?<br />
            <span style={{ color: 'var(--accent)' }}>Let's build it.</span>
          </h2>
          <p className="text-base max-w-md mx-auto mb-12" style={{ color: 'var(--muted)' }}>
            Whether you want to collaborate, hire, or just vibe about tech — I'm always open to a conversation.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            {links.map(link => (
              <a
                key={link.label}
                href={link.href}
                target={link.primary ? undefined : '_blank'}
                rel="noreferrer"
                className="font-mono-custom text-xs tracking-widest uppercase px-8 py-4 rounded-sm font-bold transition-all duration-200"
                style={link.primary ? { background: 'var(--accent)', color: '#000' } : { border: '1px solid var(--border)', color: '#f0f0f0' }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement
                  if (link.primary) { el.style.background = '#fff' }
                  else { el.style.borderColor = 'var(--accent)'; el.style.color = 'var(--accent)' }
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement
                  if (link.primary) { el.style.background = 'var(--accent)' }
                  else { el.style.borderColor = 'var(--border)'; el.style.color = '#f0f0f0' }
                }}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
