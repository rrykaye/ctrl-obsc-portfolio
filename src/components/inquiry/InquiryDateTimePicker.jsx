import { useEffect, useId, useRef, useState } from 'react'
import { AltArrowLeftIcon } from '@solar-icons/react/linear/alt-arrow-left'
import { AltArrowRightIcon } from '@solar-icons/react/linear/alt-arrow-right'
import { CalendarIcon } from '@solar-icons/react/linear/calendar'
import { ClockCircleIcon } from '@solar-icons/react/linear/clock-circle'
import { SortVerticalIcon } from '@solar-icons/react/linear/sort-vertical'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

const twoDigits = number => String(number).padStart(2, '0')
const buttonStyle = 'min-h-8! cursor-pointer rounded-obsc-sm px-2 text-[14px] hover:bg-action/20 focus-visible:bg-action/20 motion-safe:transition-colors motion-safe:duration-(--motion-fast)'
const timeControl = 'h-10 min-w-0 w-full rounded-obsc-sm border border-(--inquiry-field-border) bg-(--inquiry-field-surface) px-2 text-body-default text-[#eeeeee]'

function DateChoices({ value, select }) {
  const today = new Date()
  const [year, month] = value ? value.split('-').map(Number) : [today.getFullYear(), today.getMonth() + 1]
  const [shown, setShown] = useState(() => new Date(year, month - 1, 1))
  const shownYear = shown.getFullYear()
  const shownMonth = shown.getMonth()
  const firstDay = (shown.getDay() + 6) % 7
  const days = new Date(shownYear, shownMonth + 1, 0).getDate()
  const monthLabel = shown.toLocaleDateString('en', { month: 'long', year: 'numeric' })
  const dayValue = day => `${shownYear}-${twoDigits(shownMonth + 1)}-${twoDigits(day)}`

  return <>
    <div className="mb-2 flex items-center justify-between gap-1">
      <button type="button" className={buttonStyle} aria-label="Previous month" onClick={() => setShown(new Date(shownYear, shownMonth - 1, 1))}>
        <AltArrowLeftIcon aria-hidden="true" size={16} />
      </button>
      <p className="text-center text-[14px] font-medium" aria-live="polite">{monthLabel}</p>
      <button type="button" className={buttonStyle} aria-label="Next month" onClick={() => setShown(new Date(shownYear, shownMonth + 1, 1))}>
        <AltArrowRightIcon aria-hidden="true" size={16} />
      </button>
    </div>
    <div className="grid grid-cols-7 gap-0.5 text-center">
      {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map(day => <span key={day} aria-hidden="true" className="text-[12px] text-[#bdbdbd]">{day}</span>)}
      {Array.from({ length: firstDay }, (_, index) => <span key={'space-' + index} />)}
      {Array.from({ length: days }, (_, index) => {
        const day = index + 1
        const selected = value === dayValue(day)
        return <button type="button" key={day} aria-label={monthLabel + ', ' + day} aria-pressed={selected}
          className={buttonStyle + ' px-0! ' + (selected ? 'bg-action text-[#ffffff]' : '')}
          onClick={() => select(dayValue(day))}>{day}</button>
      })}
    </div>
    <div className="mt-2 flex justify-between border-t border-stroke-subtle pt-1 text-action-focus">
      <button type="button" className={buttonStyle} onClick={() => select('')}>Clear</button>
      <button type="button" className={buttonStyle} onClick={() => select(`${today.getFullYear()}-${twoDigits(today.getMonth() + 1)}-${twoDigits(today.getDate())}`)}>Today</button>
    </div>
  </>
}

function TimeChoices({ value, select }) {
  const [initialHour, initialMinute] = value ? value.split(':').map(Number) : [12, 0]
  const hour = useRef(null)
  const minute = useRef(null)
  const [period, setPeriod] = useState(initialHour < 12 ? 'AM' : 'PM')
  const togglePeriod = () => setPeriod(previous => previous === 'AM' ? 'PM' : 'AM')

  function applyTime() {
    if (!hour.current.reportValidity() || !minute.current.reportValidity()) return
    const hours = Number(hour.current.value) % 12 + (period === 'PM' ? 12 : 0)
    select(twoDigits(hours) + ':' + twoDigits(Number(minute.current.value)))
  }

  return <>
    <div className="grid grid-cols-3 gap-2" onKeyDown={event => {
      if (event.key !== 'Enter' || event.target.type !== 'number') return
      event.preventDefault()
      applyTime()
    }}>
      <label className="grid gap-1 text-[15px] text-[#bdbdbd]">Hour
        <input ref={hour} required type="number" min={1} max={12} defaultValue={initialHour % 12 || 12} className={timeControl} />
      </label>
      <label className="grid gap-1 text-[15px] text-[#bdbdbd]">Minute
        <input ref={minute} required type="number" min={0} max={59} defaultValue={twoDigits(initialMinute)} className={timeControl} />
      </label>
      <div className="grid gap-1 text-[15px] text-[#bdbdbd]">
        <span aria-hidden="true">Period</span>
        <button type="button" aria-label={`Period: ${period.toLowerCase()}. Switch to ${period === 'AM' ? 'pm' : 'am'}`}
          className={timeControl + ' flex min-h-10! cursor-pointer items-center justify-between gap-1 hover:bg-action/15 motion-safe:transition-colors motion-safe:duration-(--motion-fast)'}
          onClick={togglePeriod} onKeyDown={event => {
            if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return
            event.preventDefault()
            togglePeriod()
          }}>
          {period.toLowerCase()}
          <SortVerticalIcon aria-hidden="true" size={16} className="shrink-0 text-action-focus" />
        </button>
      </div>
    </div>
    <div className="mt-3 flex justify-between text-action-focus">
      <button type="button" className={buttonStyle + ' text-[16px]!'} onClick={() => select('')}>Clear</button>
      <button type="button" className={buttonStyle + ' rounded-full! border border-brand-primary bg-action/15 text-[16px]! hover:border-action-focus'} onClick={applyTime}>Set time</button>
    </div>
  </>
}

export default function InquiryDateTimePicker({ kind, label, value, onSelect }) {
  const [open, setOpen] = useState(false)
  const anchor = useRef(null)
  const trigger = useRef(null)
  const popup = useId()
  const reduced = useReducedMotion()
  const date = kind === 'date'
  const Icon = date ? CalendarIcon : ClockCircleIcon
  const Choices = date ? DateChoices : TimeChoices

  useEffect(() => {
    if (!open) return
    const dismiss = event => {
      if (!anchor.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', dismiss)
    return () => document.removeEventListener('pointerdown', dismiss)
  }, [open])

  function close() {
    setOpen(false)
    trigger.current?.focus()
  }

  return <div ref={anchor} className="absolute inset-y-0 left-1 flex items-center"
    onBlur={event => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false) }}
    onKeyDown={event => {
      if (open && event.key === 'Escape' && !event.defaultPrevented) {
        event.preventDefault()
        close()
      }
    }}>
    <button ref={trigger} type="button" aria-label={`Open ${date ? 'calendar' : 'time picker'} for ${label}`}
      aria-expanded={open} aria-controls={open ? popup : undefined}
      className="grid size-11 min-h-11! cursor-pointer place-items-center rounded-full text-[#bdbdbd] hover:text-action-focus aria-expanded:text-action-focus motion-safe:transition-colors motion-safe:duration-(--motion-fast)"
      onClick={() => setOpen(previous => !previous)}>
      <Icon aria-hidden="true" size={20} />
    </button>
    <AnimatePresence initial={false}>
      {open && <motion.div id={popup} role="group" aria-label={date ? 'Calendar' : 'Time picker'}
        initial={reduced ? false : { opacity: 0, y: -4, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduced ? undefined : { opacity: 0, y: -4, scale: 0.98, pointerEvents: 'none', transition: { duration: 0.15 } }}
        transition={{ duration: reduced ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
        className={`absolute top-full left-0 z-30 mt-1 w-[17rem] max-w-[calc(100vw-4.5rem)] origin-top-left rounded-obsc-lg bg-surface-end p-3 text-[#eeeeee] shadow-obsc-lg ${date ? 'border border-brand-primary' : ''}`}>
        <Choices value={value} select={next => { onSelect(next); close() }} />
      </motion.div>}
    </AnimatePresence>
  </div>
}
