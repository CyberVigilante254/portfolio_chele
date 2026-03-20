// No 'use client' needed — no browser events, pure CSS animation

const items = [
  'React Native',
  'Python',
  'Esports Tech',
  'Mobile Dev',
  'Cybersecurity',
  'Automation',
  'Linux',
  'Web Scraping',
  'UI/UX',
  'Systems Thinking',
]

export default function Marquee() {
  return (
    <div
      className="overflow-hidden py-5"
      style={{
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
        background: 'var(--surface)',
      }}
    >
      {/*
        width: max-content — lets the row grow as wide as it needs to
        marquee-track — the CSS animation class from globals.css
        We render items twice so when the first set slides out,
        the second set is already in place — seamless loop
      */}
      <div
        className="marquee-track flex gap-12 whitespace-nowrap"
        style={{ width: 'max-content' }}
      >
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="font-syne font-bold text-sm tracking-widest uppercase inline-flex items-center gap-6"
            style={{ color: 'var(--muted)' }}
          >
            {item}
            {/* Decorative star separator between items */}
            <span style={{ color: 'var(--accent)', fontSize: '1.2rem' }}>✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}