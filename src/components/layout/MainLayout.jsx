import { useEffect, useLayoutEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Container from './Container'
import Footer from './Footer'
import Navbar from './Navbar'

export default function MainLayout() {
  const main = useRef(null)
  const { pathname } = useLocation()
  const previous = useRef(pathname)

  useLayoutEffect(() => {
    if (previous.current !== pathname) {
      main.current.focus({ preventScroll: true })
      previous.current = pathname
    }
    window.scrollTo(0, 0)
  }, [pathname])

  useEffect(() => {
    const decorations = main.current.querySelectorAll('.illustration-bob, .illustration-pulse, [data-animate-artwork], [data-reveal-on-view]')
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.dataset.inView = 'true'
          observer.unobserve(entry.target)
        }
      }
    })
    decorations.forEach(element => observer.observe(element))
    return () => observer.disconnect()
  }, [pathname])

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-30 focus:bg-background focus:p-3"
        onClick={event => {
          event.preventDefault()
          main.current.focus()
          main.current.scrollIntoView()
        }}>
        Skip to content
      </a>
      <Navbar />
      <Container key={pathname} as="main" ref={main} id="main-content" tabIndex={-1}
        className={`page-entrance flex-1 pt-[calc(--spacing(4)_+_24px)] pb-section-gap focus:outline-none md:pt-[calc(--spacing(6)_+_30px)] ${pathname === '/start-a-project' ? '@container' : ''}`}>
        <Outlet />
      </Container>
      <Footer />
    </div>
  )
}

