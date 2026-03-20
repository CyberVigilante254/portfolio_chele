'use client'
import Link from 'next/link'

export default function Nav() {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-12 py-5"
      style={{ background: 'rgba(6,6,8,0.85)', backdropFilter: 'blur(20px)', borderBottom: '1px solid var(--border)' }}
    >
      <Link href="/" className="font-syne font-extrabold text-sm tracking-widest" style={{ color: 'var(--accent)' }}>
        THE.BUILDER
      </Link>
      <ul className="flex gap-10 list-none">
        {['about', 'projects', 'contact'].map(item => (
          <li key={item}>
            <a
              href={`#${item}`}
              className="font-mono-custom text-xs tracking-widest uppercase"
              style={{ color: 'var(--muted)' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--accent)' }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--muted)' }}
            >
              {item}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
