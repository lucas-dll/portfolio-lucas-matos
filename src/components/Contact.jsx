import { Monogram } from './Header'
import { SocialLinks } from './Shared'

export function Contact({ copy }) {
  return (
    <section className="contact" id="contato" tabIndex="-1" aria-labelledby="contact-title">
      <div className="container contact-inner">
        <h2 id="contact-title">{copy.contactLead} <span>{copy.contactAccent}</span></h2>
        <SocialLinks email />
      </div>
    </section>
  )
}

export function Footer({ copy }) {
  const year = new Date().getFullYear()
  return (
    <footer className="container footer">
      <span><Monogram />© {year} Lucas Matos</span>
      <span>{copy.degree} — CEUMA</span>
    </footer>
  )
}
