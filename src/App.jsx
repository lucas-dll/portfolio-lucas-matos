import { useEffect, useState } from 'react'
import { content } from './data/content'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About, Education } from './components/Profile'
import { Projects } from './components/Projects'
import { Certificates } from './components/Certificates'
import { Skills } from './components/Skills'
import { Contact, Footer } from './components/Contact'

const languageKey = 'portfolio-language'

function savedLocale() {
  try {
    if (localStorage.getItem(languageKey) === 'en') return 'en'
  } catch {
    // Language switching also works when storage is unavailable.
  }
  return 'pt-BR'
}

export default function App({ initialYear = new Date().getFullYear() }) {
  const [locale, setLocale] = useState('pt-BR')
  const [year, setYear] = useState(initialYear)
  const copy = content[locale]

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const observer = new IntersectionObserver(entries => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue
        observer.unobserve(target)
        if (!motion.matches) {
          target.animate(
            [{ opacity: .8, transform: 'translateY(7px)' }, { opacity: 1, transform: 'translateY(0)' }],
            { duration: 245, easing: 'ease-out' },
          )
        }
      }
    }, { threshold: .12 })
    document.querySelectorAll('.section-heading, .project-card, .skill-category').forEach(node => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    setLocale(savedLocale())
    setYear(new Date().getFullYear())
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale
    document.title = copy.title
    document.querySelector('meta[name="description"]').content = copy.description
  }, [locale, copy])

  function changeLocale(nextLocale) {
    setLocale(nextLocale)
    try {
      localStorage.setItem(languageKey, nextLocale)
    } catch {
      // Keep the chosen language for the current visit.
    }
  }

  return (
    <>
      <a className="skip-link" href="#conteudo">{copy.skip}</a>
      <Header copy={copy} locale={locale} onLocaleChange={changeLocale} />
      <main id="conteudo" tabIndex="-1">
        <Hero copy={copy} />
        <About copy={copy} />
        <Education copy={copy} />
        <Projects copy={copy} locale={locale} />
        <Certificates copy={copy} locale={locale} />
        <Skills copy={copy} locale={locale} />
        <Contact copy={copy} />
      </main>
      <Footer copy={copy} year={year} />
    </>
  )
}
