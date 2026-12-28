import './Footer.css'

export default function Footer({ note = '' }) {
  return (
    <footer className="footer">
      <span className="footer__brand">HOW TO MAKE CAD</span>
      <span className="footer__meta">
        {typeof note === 'string' && note.trim() !== '' && <span className="footer__note">{note}</span>}
      </span>
    </footer>
  )
}
