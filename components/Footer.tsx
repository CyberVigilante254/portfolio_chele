export default function Footer() {
  return (
    <footer
      className="flex items-center justify-between px-12 py-8"
      style={{
        borderTop: '1px solid var(--border)',
        background: 'var(--bg)',
      }}
    >
      {/* Brand */}
      <span
        className="font-syne font-extrabold text-base"
        style={{ color: 'var(--accent)' }}
      >
        THE.BUILDER
      </span>

      {/* Credit */}
      <p
        className="font-mono-custom text-xs tracking-wide"
        style={{ color: 'var(--muted)' }}
      >
        Designed & built with intention — 2025
      </p>

      {/* Motto */}
      <p
        className="font-mono-custom text-xs tracking-wide"
        style={{ color: 'var(--muted)' }}
      >
        Bias toward action. Always.
      </p>
    </footer>
  )
}