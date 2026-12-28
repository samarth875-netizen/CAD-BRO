import HeroTitle3D from './HeroTitle3D'
import { siteContent } from '../content/content'
import './Hero.css'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__grid" aria-hidden="true" />
      <h1 className="sr-only">{siteContent.hero.title}</h1>
      <div className="hero__stage" aria-hidden="true">
        <HeroTitle3D title={siteContent.hero.title} />
      </div>
      <div className="hero__scroll" aria-hidden="true">
        <span>SCROLL</span>
        <i />
      </div>
    </section>
  )
}
