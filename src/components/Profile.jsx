import { CalendarDays, GraduationCap, Layers, MapPin, UserRound } from 'lucide-react'
import { asset } from '../data/content'
import { SectionHeading } from './Shared'

export function About({ copy }) {
  return (
    <section className="container section about" id="sobre" tabIndex="-1" aria-labelledby="about-title">
      <SectionHeading id="about-title" title={copy.about} Icon={UserRound} />
      <div className="bio">
        {copy.bio.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      </div>
    </section>
  )
}

export function Education({ copy }) {
  const details = [
    [copy.start, copy.startValue, CalendarDays],
    [copy.term, copy.termValue, Layers],
    [copy.graduation, '2031', GraduationCap],
  ]

  return (
    <section className="container section" id="formacao" tabIndex="-1" aria-labelledby="education-title">
      <SectionHeading id="education-title" title={copy.education} Icon={GraduationCap} />
      <article className="education-card">
        <div className="education-brand" aria-hidden="true">
          <span style={{ '--logo': `url(${asset('logos/ceuma.webp')})` }} />
        </div>
        <div className="education-name">
          <span className="status"><i />{copy.status}</span>
          <h3>{copy.degree}</h3>
          <p>{copy.university}</p>
          <span className="campus"><MapPin size={15} aria-hidden="true" />{copy.campus}</span>
        </div>
        <dl className="education-details">
          {details.map(([label, value, Icon]) => (
            <div className="education-detail" key={label}>
              <Icon size={17} aria-hidden="true" />
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </article>
    </section>
  )
}
