'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const stats = [
  { num: '5+', label: 'Projects Shipped' },
  { num: '3+', label: 'Domains Mastered' },
  { num: '∞',  label: 'Ideas in the Pipeline' },
]

export default function Stats() {
  const ref = useRef(null)

  // Once this element enters the viewport, inView becomes true
  // once: true means it only triggers once, not every time you scroll past
  const inView = useInView(ref, { once: true })

  return (
    <div
      ref={ref}
      className="grid grid-cols-3 mx-12"
      style={{
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: i * 0.15, duration: 0.6 }}
          className="py-10 px-8 text-center"
          style={{
            borderRight: i < stats.length - 1 ? '1px solid var(--border)' : 'none',
          }}
        >
          {/* The big number */}
          <div
            className="font-syne font-extrabold"
            style={{ fontSize: '3rem', color: 'var(--accent)', lineHeight: 1 }}
          >
            {stat.num}
          </div>

          {/* The label underneath */}
          <div
            className="font-mono-custom text-xs tracking-widest uppercase mt-2"
            style={{ color: 'var(--muted)' }}
          >
            {stat.label}
          </div>
        </motion.div>
      ))}
    </div>
  )
}