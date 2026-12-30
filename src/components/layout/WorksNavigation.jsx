import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUp } from 'lucide-react'

export default function WorksNavigation({ showBack }) {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    function update() {
      setShowTop(window.scrollY > window.innerHeight * .75)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  function scrollToTop() {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById('main-content')?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' })
  }

  return (
    <>
      {showBack && <div className="mx-auto mb-1 max-w-[75.5625rem]">
        <Link to="/works" className="group inline-flex min-h-target items-center gap-2 text-body-small text-copy">
          <ArrowLeft aria-hidden="true" size={16} className="motion-safe:transition-transform motion-safe:duration-(--motion-fast) motion-safe:group-hover:-translate-x-1" />
          Back to Works
        </Link>
      </div>}
      {showTop && <button type="button" aria-label="Scroll to top" onClick={scrollToTop}
        className="fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-20 grid size-11 cursor-pointer place-items-center rounded-full border border-stroke-default bg-surface-end text-copy shadow-obsc-md hover:border-action-focus hover:text-action-focus">
        <ArrowUp aria-hidden="true" size={20} />
      </button>}
    </>
  )
}
