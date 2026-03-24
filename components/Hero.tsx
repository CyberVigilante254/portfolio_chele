'use client'
import { motion } from 'framer-motion'
import { section } from 'framer-motion/client'
import Image from 'next/image'

export default function Hero() {
  return (
    <section
      className="min-h-screen grid items-center gap-16 px-12 pt-32 pb-16 relative overflow-hidden"
      style={{ gridTemplateColumns: '1fr 1fr', maxWidth: '100%' }}
    >
      <div className="absolute inset-0 grid-bg" />

      <div
        className="absolute pointer-events-none"
        style={{
          width: 700, height: 700,
          background: 'radial-gradient(circle, rgba(232,255,71,0.08) 0%, transparent 70%)',
          top: -200, right: -200,
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          width: 500, height: 500,
          background: 'radial-gradient(circle, rgba(71,200,255,0.06) 0%, transparent 70%)',
          bottom: -100, left: -100,
        }}
      />

      {/* LEFT */}
      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="inline-flex items-center gap-2 font-mono-custom text-xs tracking-widest uppercase mb-8 px-3 py-1.5 rounded-sm"
          style={{ color: 'var(--accent)', border: '1px solid rgba(232,255,71,0.3)' }}
        >
          <span
            className="pulse-dot w-1.5 h-1.5 rounded-full inline-block"
            style={{ background: 'var(--accent)' }}
          />
          Available for work
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="font-syne font-extrabold leading-none tracking-tight"
          style={{ fontSize: 'clamp(3.5rem, 7vw, 6rem)' }}
        >
          Collins.<br />
          <span style={{ color: 'var(--accent)' }}>Executor.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="font-mono-custom text-sm mt-6"
          style={{ color: 'var(--muted)' }}
        >
          // Full-Stack Developer &amp; Digital Solutions Architect
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="text-base mt-6 leading-relaxed max-w-md"
          style={{ color: 'rgba(240,240,240,0.65)' }}
        >
          I build practical, scalable digital solutions at the intersection of
          technology, user experience, and real-world problem-solving. From
          esports platforms to mobile apps — ideas become products.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="flex gap-4 mt-10"
        >
          <a
            href="#projects"
            className="font-mono-custom text-xs tracking-widest uppercase px-8 py-4 rounded-sm font-bold transition-all duration-200"
            style={{ background: 'var(--accent)', color: '#000' }}
            onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => {
              e.currentTarget.style.background = '#fff'
            }}
            onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => {
              e.currentTarget.style.background = 'var(--accent)'
            }}
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="font-mono-custom text-xs tracking-widest uppercase px-8 py-4 rounded-sm transition-all duration-200"
            style={{ border: '1px solid var(--border)', color: '#f0f0f0' }}
            onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => {
              e.currentTarget.style.borderColor = 'var(--accent)'
              e.currentTarget.style.color = 'var(--accent)'
            }}
            onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => {
              e.currentTarget.style.borderColor = 'var(--border)'
              e.currentTarget.style.color = '#f0f0f0'
            }}
          >
            Let&apos;s Talk
          </a>
        </motion.div>
      </div>

      {/* RIGHT — Photo */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.4 }}
        className="relative z-10 flex justify-center items-center"
      >
        <div className="relative" style={{ width: 360, height: 440 }}>
          <div
            className="absolute rounded-md z-0"
            style={{
              inset: -3,
              background: 'linear-gradient(135deg, var(--accent), var(--accent3), var(--accent2))',
            }}
          />
          <div
            className="absolute rounded-md"
            style={{
              top: 16, left: 16, right: -16, bottom: -16,
              border: '1.5px dashed rgba(232,255,71,0.25)',
              zIndex: -1,
            }}
          />
          <div className="absolute rounded-md overflow-hidden" style={{ inset: 3, zIndex: 10 }}>
            <Image
              src="/profile.jpg"
              alt="Profile"
              fill
              style={{ objectFit: 'cover', objectPosition: 'top' }}
              priority
            />
          </div>
          <div
            className="absolute z-20 rounded px-4 py-3"
            style={{
              bottom: '-1rem', left: '-2rem',
              background: 'var(--surface2)',
              border: '1px solid var(--border)',
            }}
          >
            <p className="font-mono-custom text-xs tracking-widest uppercase" style={{ color: 'var(--muted)' }}>
              Status
            </p>
            <p className="font-syne font-extrabold text-lg mt-1" style={{ color: 'var(--accent)' }}>
              Building 🔨
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  )
}