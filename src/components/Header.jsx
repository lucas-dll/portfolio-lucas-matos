import { useEffect, useRef, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'

export function Monogram() {
  return (
    <svg className="monogram" viewBox="0 0 44 44" aria-hidden="true">
      <rect x=".5" y=".5" width="43" height="43" rx="10" fill="none" stroke="currentColor" opacity=".26" />
      <path d="M9 13v18h10m-2-5V13l9 8 9-8v18" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="square" />
    </svg>
  )
}

export function Header({ copy, locale, onLocaleChange }) {
  const [light, setLight] = useState(false)

  useEffect(() => {
    setLight(document.documentElement.dataset.theme === 'light')
  }, [])

  function toggleTheme() {
    const nextTheme = light ? 'dark' : 'light'
    document.documentElement.dataset.theme = nextTheme
    setLight(!light)
    try {
      localStorage.setItem('portfolio-theme', nextTheme)
    } catch {}
  }

  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  const navigation = useRef(null)
  const links = [
    ['sobre', copy.about], ['formacao', copy.education], ['projetos', locale === 'en' ? 'Projects' : 'Projetos'],
    ['certificados', copy.certificates], ['contato', copy.contact],
  ]

  useEffect(() => {
    if (!open) return
    navigation.current?.querySelector('a')?.focus()
    function onKeyDown(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  function goToSection(event, id) {
    setOpen(false)
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
    document.getElementById(id)?.focus({ preventScroll: true })
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#inicio" aria-label={copy.home} onClick={event => goToSection(event, 'inicio')}>
          <Monogram />
          <span>Lucas Matos</span>
        </a>
        <nav className={open ? 'navigation is-open' : 'navigation'} id="main-navigation" ref={navigation} aria-label={copy.nav}>
          {links.map(([id, label]) => <a key={id} href={`#${id}`} onClick={event => goToSection(event, id)}>{label}</a>)}
        </nav>
        <div className="header-controls">
          <div className="languages" role="group" aria-label={copy.language}>
            <button type="button" lang="pt-BR" aria-label="Português do Brasil" aria-pressed={locale === 'pt-BR'} onClick={() => onLocaleChange('pt-BR')}>PT</button>
            <button type="button" lang="en" aria-label="English" aria-pressed={locale === 'en'} onClick={() => onLocaleChange('en')}>EN</button>
          </div>
          <button className="theme-toggle" type="button" aria-label={locale === 'en' ? 'Light theme' : 'Tema claro'} aria-pressed={light} onClick={toggleTheme}>
            <Sun size={19} className="theme-sun" aria-hidden="true" />
            <Moon size={19} className="theme-moon" aria-hidden="true" />
          </button>
          <button className="menu-toggle"  type="button" ref={toggle} aria-expanded={open} aria-controls="main-navigation" aria-label={open ? copy.closeMenu : copy.openMenu} onClick={() => setOpen(!open)}>
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  )
}
