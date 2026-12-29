import { useRef, useState } from 'react'
import { CloseIcon } from '@solar-icons/react/linear/close'
import { HashtagIcon } from '@solar-icons/react/bold/hashtag'
import { LetterIcon } from '@solar-icons/react/bold/letter'
import { LinkIcon } from '@solar-icons/react/bold/link'
import { MentionCircleIcon } from '@solar-icons/react/bold/mention-circle'
import { PhoneIcon } from '@solar-icons/react/bold/phone'
import { TextHeadingIcon } from '@solar-icons/react/bold/text-heading'
import { UserRoundedIcon } from '@solar-icons/react/bold/user-rounded'
import InquiryDateTimePicker from './InquiryDateTimePicker'
import styles from './InquiryField.module.css'
import { Input, Textarea } from '../ui'
import { formatTicketPrices } from '../../data/posterInquiry'

const fieldIcons = { number: HashtagIcon, url: LinkIcon, links: LinkIcon, email: LetterIcon }
const contactFieldIcons = { name: UserRoundedIcon, otherContact: PhoneIcon, instagram: MentionCircleIcon, facebook: LinkIcon }

export default function InquiryTextControl({ controlRef, kind, name, fieldLabel, value, onValueChange, onBlur, onClick, onKeyDown, ...props }) {
  const localRef = useRef(null)
  const input = controlRef ?? localRef
  const [pickerOpen, setPickerOpen] = useState(false)
  const multiline = kind === 'links'
  const dateTime = kind === 'date' || kind === 'time'
  const Control = multiline ? Textarea : Input
  const FieldIcon = contactFieldIcons[name] ?? fieldIcons[kind] ?? TextHeadingIcon
  const canClear = !dateTime && kind !== 'number' && Boolean(value)
  const fieldClass = `${styles.field} ${styles.example} h-target! min-h-target bg-(--inquiry-choice-surface) pl-[52px] text-body-default font-regular text-(--color-interface-text) [--color-stroke-default:var(--inquiry-field-border)] focus-visible:outline-offset-[-2px] aria-invalid:focus-visible:outline-offset-2`
  const padding = canClear ? ' pr-[52px]' : ' pr-5'
  return <div className="group relative" onBlur={dateTime ? event => {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setPickerOpen(false)
  } : undefined}>
    <Control ref={input} name={name} value={value} data-empty-date-time={dateTime && !value ? '' : undefined}
      onChange={event => onValueChange(event.target.value)}
      onClick={event => {
        if (dateTime) setPickerOpen(true)
        onClick?.(event)
      }}
      onKeyDown={event => {
        onKeyDown?.(event)
        if (!dateTime || event.defaultPrevented) return
        if (event.key === 'Escape' && pickerOpen) {
          event.preventDefault()
          setPickerOpen(false)
        } else if (event.altKey && event.key === 'ArrowDown') {
          event.preventDefault()
          setPickerOpen(true)
        }
      }}
      onBlur={event => {
        if (name === 'battleTickets') {
          const formatted = formatTicketPrices(event.target.value)
          if (formatted !== value) onValueChange(formatted)
        }
        onBlur?.(event)
      }} {...props} {...(multiline
      ? { rows: 1, wrap: 'soft', resizable: false, className: fieldClass + padding + ' overflow-y-auto rounded-full py-[calc((var(--spacing-target)_-_var(--text-body-default--line-height)_-_2px)/2)]! [scrollbar-width:none]' }
      : { type: kind === 'textarea' ? 'text' : kind, step: kind === 'number' ? 'any' : undefined,
          className: fieldClass + padding + ' text-ellipsis focus:text-clip' + (dateTime ? ' [&::-webkit-calendar-picker-indicator]:hidden' : '') +
            (kind === 'time' ? ' text-[length:calc(var(--text-body-default)_+_2px)]!' : '') })} />
    {dateTime ? <InquiryDateTimePicker kind={kind} label={fieldLabel} value={value} onSelect={onValueChange}
      inputRef={input} open={pickerOpen} setOpen={setPickerOpen} /> :
      <FieldIcon aria-hidden="true" size={20}
        className="pointer-events-none absolute top-1/2 left-[20px] -translate-y-1/2 text-(--color-interface-placeholder) group-has-aria-invalid:text-error" />}
    {canClear && <button type="button" aria-label={'Clear ' + fieldLabel}
      className="group/clear absolute top-1/2 right-2 grid size-10 min-h-10! -translate-y-1/2 cursor-pointer place-items-center rounded-full text-(--color-interface-muted) hover:text-copy"
      onMouseDown={event => event.preventDefault()}
      onClick={() => { onValueChange(''); input.current?.focus() }}>
      <span className="grid size-6 place-items-center rounded-full group-hover/clear:bg-surface-start motion-safe:transition-colors motion-safe:duration-(--motion-fast)">
        <CloseIcon aria-hidden="true" size={14} />
      </span>
    </button>}
  </div>
}
