import { ArrowDown, Braces, CircuitBoard, MapPin } from 'lucide-react'
import { SocialLinks } from './Shared'

const codeLines = [66, 47, 74, 56, 31]

function HeroGraphic() {
  return (
    <div className="hero-graphic" aria-hidden="true">
      <div className="hero-grid" />
      <div className="hero-frame hero-frame-back" />
      <div className="hero-frame hero-frame-front">
        <div className="window-bar"><span /><span /><span /><Braces size={15} /></div>
        <div className="hero-panels">
          <div className="code-panel">
            <span className="code-symbol">&lt;/&gt;</span>
            {codeLines.map(width => <i key={width} style={{ width: `${width}%` }} />)}
          </div>
          <div className="chart-panel">
            <div className="bar-chart"><i /><i /><i /><i /><i /></div>
            <div className="line-chart">
              <svg viewBox="0 0 150 64" preserveAspectRatio="none">
                <path d="M0 56H150M0 36H150M0 16H150M30 0V64M65 0V64M100 0V64M135 0V64" stroke="currentColor" opacity=".15" fill="none" />
                <path d="M0 54 18 45 31 51 49 33 64 40 81 29 95 35 117 16 130 22 150 6" stroke="currentColor" fill="none" strokeWidth="2" strokeLinejoin="round" />
                <circle cx="137" cy="16.5" r="3" fill="currentColor" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-chip"><CircuitBoard size={26} strokeWidth={1.4} /></div>
      <span className="graphic-cross cross-top">+</span><span className="graphic-cross cross-bottom">+</span>
    </div>
  )
}

export function Hero({ copy }) {
  return (
    <section className="hero container" id="inicio" tabIndex="-1" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="hero-location"><MapPin size={15} aria-hidden="true" />{copy.location}</p>
        <h1 id="hero-title">Lucas <span>Matos</span></h1>
        <p className="hero-discipline">{copy.discipline}</p>
        <p className="hero-intro">{copy.intro}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projetos">{copy.explore}<ArrowDown aria-hidden="true" /></a>
          <SocialLinks />
        </div>
      </div>
      <HeroGraphic />
    </section>
  )
}
