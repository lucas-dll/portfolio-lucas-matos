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

function initialLocale() {
  try {
    if (localStorage.getItem(languageKey) === 'en') return 'en'
  } catch {
    // Language switching also works when storage is unavailable.
  }
  return 'pt-BR'
}

export default function App() {
  const [locale, setLocale] = useState(initialLocale)
  const copy = content[locale]

  useEffect(() => {
    document.documentElement.lang = locale
    document.title = copy.title
    document.querySelector('meta[name="description"]').content = copy.description
    try {
      localStorage.setItem(languageKey, locale)
    } catch {
      // Keep the chosen language for the current visit.
    }
  }, [locale, copy])

  return (
    <>
      <a className="skip-link" href="#conteudo">{copy.skip}</a>
      <Header copy={copy} locale={locale} onLocaleChange={setLocale} />
      <main id="conteudo" tabIndex="-1">
        <Hero copy={copy} />
        <About copy={copy} />
        <Education copy={copy} />
        <Projects copy={copy} locale={locale} />
        <Certificates copy={copy} locale={locale} />
        <Skills copy={copy} />
        <Contact copy={copy} />
      </main>
      <Footer copy={copy} />
    </>
  )
}
