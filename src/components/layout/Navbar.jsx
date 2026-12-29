import { useLocation } from 'react-router-dom'
import BrandLink from './BrandLink'
import { useState } from 'react'
import { flushSync } from 'react-dom'
import ThemeToggle from './ThemeToggle'
import Container from './Container'
import MobileMenu from './MobileMenu'
import { ProjectLink, Navigation } from './Navigation'

export default function Navbar() {
  const location = useLocation()
  const [light, setLight] = useState(() => document.documentElement.dataset.theme === 'light')
  function toggleTheme() {
    const next = light ? 'dark' : 'light'
    const applyTheme = () => {
      document.documentElement.dataset.theme = next
      flushSync(() => setLight(next === 'light'))
    }
    if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.startViewTransition(applyTheme)
    } else {
      applyTheme()
    }
    try { localStorage.setItem('ctrl-obsc-theme', next) } catch { /* Theme still applies to this session. */ }
  }
  const themeToggle = <ThemeToggle light={light} onToggle={toggleTheme} />
  return (
    <header className="relative z-20 bg-background text-copy">
      <Container className="relative grid grid-cols-[1fr_auto] grid-rows-[4rem] items-center md:h-20 lg:mt-8 md:grid-cols-[auto_1fr_auto] md:grid-rows-1 lg:grid-cols-[1fr_auto_1fr]">
        <BrandLink />
        <Navigation label="Main" className="hidden justify-center gap-5 md:flex lg:gap-8 lg:text-body-large" />
        <div className="hidden items-center justify-self-end gap-2 md:flex"><ThemeToggle light={light} onToggle={toggleTheme} /><ProjectLink /></div>
        <MobileMenu key={location.key} themeToggle={themeToggle} />
      </Container>
    </header>
  )
}
