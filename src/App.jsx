import { MotionConfig } from 'framer-motion'

import Navigation from './components/Navigation'
import Hero from './components/Hero'
import Section from './components/Section'
import Reveal from './components/Reveal'
import TextPlaceholder, { HeadingPlaceholder } from './components/TextPlaceholder'
import CadViewport from './components/CadViewport'
import SolidWorksMark from './components/SolidWorksMark'
import Footer from './components/Footer'
import { siteContent } from './content/content'

export default function App() {
  const { nav, about, software, pro, start, footer } = siteContent

  return (
    <MotionConfig reducedMotion="user">
      <Navigation items={nav} />
      <main>
        <Hero />

        <Section id="about" label="ABOUT" title={about.title}>
          <div className="about">
            <Reveal className="about__text">
              <TextPlaceholder paragraphs={about.paragraphs} lines={7} label="ABOUT · TEXT" />
            </Reveal>
            <Reveal className="about__figure" delay={0.08}>
              <figure className="sketch">
                <img
                  src="images/about.jpg"
                  alt="CAD model of a machined part above the real metal part made from it"
                  width="900"
                  height="1162"
                  loading="lazy"
                />
                <figcaption className="sketch__caption">
                  CAD MODEL → REAL PART
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </Section>

        <Section id="software" label="SOFTWARE" title={software.title}>
          <div className="split">
            <Reveal className="split__text">
              <SolidWorksMark />
              <TextPlaceholder paragraphs={software.paragraphs} lines={6} label="SOFTWARE · TEXT" />
            </Reveal>
            <Reveal className="split__visual" delay={0.08}>
              <CadViewport modelUrl={software.viewport.modelUrl} />
            </Reveal>
          </div>
        </Section>

        <Section id="pro" label="BECOME PRO" title={pro.title}>
          <div className="split split--reversed">
            <Reveal className="split__visual">
              <div className="dwg">
                <CadViewport modelUrl={pro.viewport.modelUrl} />
                <div className="dwg__meta" aria-hidden="true">
                  <span>DWG. HTMC-02</span>
                  <span>REV 2</span>
                  <span>SHEET 1 / 1</span>
                </div>
              </div>
            </Reveal>
            <Reveal className="split__text" delay={0.08}>
              <HeadingPlaceholder text={pro.heading} label="BECOME PRO · HEADING" />
              <TextPlaceholder paragraphs={pro.paragraphs} lines={6} label="BECOME PRO · TEXT" />
            </Reveal>
          </div>
        </Section>

        <Section id="start" label="START NOW" title={start.title} className="section--poster">
          <div className="final">
            <Reveal className="final__intro">
              <TextPlaceholder paragraphs={start.paragraphs} lines={3} label="START NOW · TEXT" />
            </Reveal>
            <Reveal delay={0.08}>
              <CadViewport modelUrl={start.viewport.modelUrl} large />
            </Reveal>
            <Reveal className="final__more" delay={0.08}>
              <HeadingPlaceholder text={start.closingHeading} label="CLOSING · HEADING" />
              <TextPlaceholder
                paragraphs={start.closingParagraphs}
                lines={2}
                label="CLOSING · TEXT"
              />
            </Reveal>
          </div>
        </Section>
      </main>
      <Footer note={footer.note} />
    </MotionConfig>
  )
}
