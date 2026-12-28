import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import './Navigation.css'

export default function Navigation({ items = [] }) {
  const [active, setActive] = useState('')

  useEffect(() => {
    const sections = items.map((item) => document.getElementById(item.id)).filter(Boolean)
    if (!sections.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [items])

  return (
    <header className="nav">
      <a className="nav__brand" href="#top">
        <span className="nav__mark" aria-hidden="true" />
        HOW TO MAKE CAD
      </a>
      <nav className="nav__links" aria-label="Sections">
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`nav__link${active === item.id ? ' is-active' : ''}`}
            onClick={() => setActive(item.id)}
          >
            {item.label}
            {active === item.id && (
              <motion.span
                layoutId="nav-indicator"
                className="nav__indicator"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              />
            )}
          </a>
        ))}
      </nav>
    </header>
  )
}
