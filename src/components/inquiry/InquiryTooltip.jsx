import { useEffect, useId, useRef, useState } from 'react'
import { InfoCircleIcon } from '@solar-icons/react/bold/info-circle'

export default function InquiryTooltip({ label, id, children }) {
  const generatedId = useId()
  const tooltipId = id ?? generatedId
  const anchor = useRef(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const closeOutside = event => {
      if (!anchor.current?.contains(event.target)) setOpen(false)
    }
    const closeOnEscape = event => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [open])

  return (
    <span ref={anchor} className="relative flex shrink-0"
      onPointerEnter={event => { if (event.pointerType === 'mouse') setOpen(true) }}
      onPointerLeave={event => {
        if (event.pointerType === 'mouse' && !anchor.current?.contains(document.activeElement)) setOpen(false)
      }}>
      <button type="button" aria-label={'Help for ' + label} aria-describedby={tooltipId}
        className="grid size-11 min-h-11! shrink-0 cursor-pointer place-items-center rounded-full text-info-text hover:bg-info-surface pointer-fine:size-8 pointer-fine:min-h-8!"
        onFocus={event => { if (event.currentTarget.matches(':focus-visible')) setOpen(true) }}
        onBlur={() => setOpen(false)}
        onClick={event => {
          if (event.nativeEvent.pointerType === 'mouse') setOpen(true)
          else setOpen(previous => !previous)
        }}>
        <InfoCircleIcon aria-hidden="true" size={18} />
      </button>
      <span id={tooltipId} role="tooltip" data-open={open} aria-hidden={!open}
        className="pointer-events-none invisible absolute right-0 bottom-full z-20 w-max max-w-[min(18rem,calc(100vw-4.5rem))] pb-1.5 opacity-0 data-[open=true]:pointer-events-auto data-[open=true]:visible data-[open=true]:opacity-100 pointer-coarse:pointer-events-none pointer-coarse:data-[open=true]:pointer-events-none motion-safe:translate-y-1 motion-safe:transition-[opacity,translate,visibility] motion-safe:duration-(--motion-fast) motion-safe:ease-(--ease-entrance) motion-safe:data-[open=true]:translate-y-0">
        <span className="block rounded-[10px] bg-[#686868] px-3 py-2 text-body-small font-medium text-[#ffffff] shadow-obsc-md">
          {children}
        </span>
      </span>
    </span>
  )
}
