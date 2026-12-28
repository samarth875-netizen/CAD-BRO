import Reveal from './Reveal'
import './Section.css'

export default function Section({ id, label, title, children, className = '' }) {
  return (
    <section id={id} className={`section ${className}`.trim()}>
      <div className="section__inner">
        <Reveal>
          <header className="section__header">
            <span className="section__label">{label}</span>
            <h2 className="section__title">{title}</h2>
          </header>
        </Reveal>
        {children}
      </div>
    </section>
  )
}
