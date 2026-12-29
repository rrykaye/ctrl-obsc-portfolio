import { useLocation } from 'react-router-dom'
import { useEffect, useId, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Card, IconButton } from '../ui'
import { ProjectLink, Navigation } from './Navigation'

export default function MobileMenu({ themeToggle }) {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  const id = useId()
  const { pathname } = useLocation()

  function close(event) {
    if (event?.currentTarget.hash === '#' + pathname && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      event.preventDefault()
      toggle.current.focus()
    }
    setOpen(false)
  }

  useEffect(() => {
    if (!open) return
    function handleKey(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current.focus()
      }
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [open])

  return (
    <div className="contents md:hidden">
      <div className="flex items-center justify-self-end gap-2">
        {themeToggle}
        <IconButton ref={toggle} icon={open ? X : Menu} variant="ghost" size="lg"
        className="justify-self-end" aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} />
      </div>
      <div id={id} hidden={!open} className="opening-panel absolute inset-x-0 top-full max-h-[calc(100dvh_-_4rem)] overflow-y-auto pb-4">
        <Card className="flex flex-col items-center gap-content-gap">
          <Navigation label="Mobile" className="flex-col gap-1" onSelect={close} />
          <ProjectLink onSelect={close} />
        </Card>
      </div>
    </div>
  )
}

