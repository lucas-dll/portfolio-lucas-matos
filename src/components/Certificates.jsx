import { useState } from 'react'
import { ArrowDown, ArrowUp, ArrowUpRight, Award } from 'lucide-react'
import { asset } from '../data/content'
import { certificates } from '../data/certificates'
import { ExternalLink, SectionHeading } from './Shared'

const featured = certificates.filter(certificate => certificate.featured)

function CertificateCard({ certificate, formatDate }) {
  const { title, institution, brand, date, url, language } = certificate
  return (
    <article className="certificate-card">
      <ExternalLink href={url}>
        <span
          className="certificate-logo"
          style={{ '--logo': `url(${asset(`logos/${brand}.webp`)})` }}
          aria-hidden="true"
        />
        <div className="certificate-copy">
          <h3 lang={language}>{title}</h3>
          <p>{institution}</p>
          <time dateTime={date}>{formatDate.format(new Date(date))}</time>
        </div>
        <ArrowUpRight className="certificate-arrow" size={17} aria-hidden="true" />
      </ExternalLink>
    </article>
  )
}

export function Certificates({ copy, locale }) {
  const [expanded, setExpanded] = useState(false)
  const [category, setCategory] = useState('all')
  const list = expanded ? certificates : featured
  const visible = category === 'all' ? list : list.filter(certificate => certificate.category === category)
  const formatDate = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' })

  function toggleExpanded() {
    setExpanded(!expanded)
    setCategory('all')
  }

  return (
    <section className="container section" id="certificados" tabIndex="-1" aria-labelledby="certificates-title">
      <SectionHeading id="certificates-title" title={copy.certificates} Icon={Award} description={copy.certificateSummary} />
      <div className="certificate-controls">
        <button className="button button-accent" type="button" aria-expanded={expanded} aria-controls="certificate-list" onClick={toggleExpanded}>
          {expanded ? copy.collapse : copy.allCertificates(certificates.length)}
          {expanded ? <ArrowUp aria-hidden="true" /> : <ArrowDown aria-hidden="true" />}
        </button>
        {expanded && <div role="group" aria-label={copy.filter} className="filters">
          {Object.entries(copy.categories).map(([key, label]) => (
            <button key={key} type="button" aria-pressed={category === key} onClick={() => setCategory(key)}>{label}</button>
          ))}
        </div>}
      </div>
      <div className="certificate-grid" id="certificate-list">
        {visible.map(certificate => <CertificateCard key={certificate.id} certificate={certificate} formatDate={formatDate} />)}
      </div>
    </section>
  )
}
