import { ArrowUpRight, Mail } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import { FaLinkedin } from 'react-icons/fa6'
import { socials } from '../data/content'

export function ExternalLink({ children, ...props }) {
  return <a target="_blank" rel="noopener noreferrer" {...props}>{children}</a>
}

export function SectionHeading({ id, title, Icon, description }) {
  return (
    <div className="section-heading">
      <div className="section-title">
        <span className="section-icon"><Icon size={18} aria-hidden="true" /></span>
        <h2 id={id}>{title}</h2>
      </div>
      {description && <p>{description}</p>}
    </div>
  )
}

export function SocialLinks({ email = false }) {
  return (
    <div className="social-links">
      <ExternalLink className="button button-quiet" href={socials.github}>
        <SiGithub aria-hidden="true" /> GitHub
      </ExternalLink>
      <ExternalLink className="button button-quiet" href={socials.linkedin}>
        <FaLinkedin aria-hidden="true" /> LinkedIn
      </ExternalLink>
      {email && <a className="button button-quiet email" href={`mailto:${socials.email}`}>
        <Mail aria-hidden="true" /> {socials.email} <ArrowUpRight className="outbound" aria-hidden="true" />
      </a>}
    </div>
  )
}
