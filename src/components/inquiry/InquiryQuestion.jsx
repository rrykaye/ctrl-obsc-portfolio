import { CheckIcon } from '@solar-icons/react/linear/check'
import { CloseIcon } from '@solar-icons/react/linear/close'
import { useId, useRef, useState } from 'react'
import { DangerCircleIcon } from '@solar-icons/react/bold/danger-circle'
import { HashtagIcon } from '@solar-icons/react/bold/hashtag'
import { InfoCircleIcon } from '@solar-icons/react/bold/info-circle'
import { LetterIcon } from '@solar-icons/react/bold/letter'
import { LinkIcon } from '@solar-icons/react/bold/link'
import { MentionCircleIcon } from '@solar-icons/react/bold/mention-circle'
import { PhoneIcon } from '@solar-icons/react/bold/phone'
import { TextHeadingIcon } from '@solar-icons/react/bold/text-heading'
import { UserRoundedIcon } from '@solar-icons/react/bold/user-rounded'
import { CameraSquareIcon } from '@solar-icons/react/linear/camera-square'
import { ChatRoundDotsIcon } from '@solar-icons/react/linear/chat-round-dots'
import { LetterIcon as LetterOutlineIcon } from '@solar-icons/react/linear/letter'
import { PhoneIcon as PhoneOutlineIcon } from '@solar-icons/react/linear/phone'
import { Star } from 'lucide-react'
import { FormField, Input, Textarea } from '../ui'
import { disclaimer, formatTicketPrices, toggleChoice } from '../../data/posterInquiry'
import InquiryTooltip from './InquiryTooltip'
import InquiryDateTimePicker from './InquiryDateTimePicker'
import MatchupField from './MatchupField'
import styles from './InquiryField.module.css'

const fieldIcons = { number: HashtagIcon, url: LinkIcon, links: LinkIcon, email: LetterIcon }
const contactFieldIcons = { name: UserRoundedIcon, otherContact: PhoneIcon, instagram: MentionCircleIcon, facebook: LinkIcon }
const contactOptionIcons = { Email: LetterOutlineIcon, 'Facebook / Messenger': ChatRoundDotsIcon, Instagram: CameraSquareIcon, Other: PhoneOutlineIcon }
const previewRatios = { Square: '1', Portrait: '4 / 5', Vertical: '9 / 16', Landscape: '16 / 9', A3: '297 / 420', A4: '210 / 297', A5: '148 / 210' }

function InquiryCheckbox({ className = '', ...props }) {
  return <span className={'relative flex shrink-0 ' + className}>
    <input {...props} type="checkbox"
      className="peer size-5 cursor-pointer appearance-none rounded-[8px] border border-stroke-subtle bg-stroke-subtle checked:border-stroke-default checked:bg-action forced-colors:appearance-auto motion-safe:transition-colors motion-safe:duration-(--motion-fast)" />
    <CheckIcon aria-hidden="true" size={14} strokeWidth={2.5}
      className="pointer-events-none invisible absolute top-1/2 left-1/2 -translate-1/2 text-[#ffffff] peer-checked:visible forced-colors:hidden" />
  </span>
}

function IconField({ kind, name, fieldLabel, value, onValueChange, onBlur, ...props }) {
  const input = useRef(null)
  const multiline = kind === 'links'
  const dateTime = kind === 'date' || kind === 'time'
  const Control = multiline ? Textarea : Input
  const FieldIcon = contactFieldIcons[name] ?? fieldIcons[kind] ?? TextHeadingIcon
  const canClear = !dateTime && kind !== 'number' && Boolean(value)
  const fieldClass = styles.field + ' min-h-(--inquiry-button-height) bg-(--inquiry-field-surface) pl-[52px] text-body-default font-regular text-[#eeeeee] [--color-stroke-default:var(--inquiry-field-border)] placeholder:text-[length:calc(var(--text-body-default)_-_2px)] placeholder:text-[#494949] placeholder:italic placeholder:opacity-100 focus-visible:outline-offset-[-2px] aria-invalid:focus-visible:outline-offset-2'
  const padding = canClear ? ' pr-[52px]' : ' pr-5'
  return <div className="group relative">
    <Control ref={input} name={name} value={value} onChange={event => onValueChange(event.target.value)}
      onBlur={event => {
        if (name === 'battleTickets') {
          const formatted = formatTicketPrices(event.target.value)
          if (formatted !== value) onValueChange(formatted)
        }
        onBlur?.(event)
      }} {...props} {...(multiline
      ? { rows: 1, wrap: 'soft', resizable: false, className: fieldClass + padding + ' h-(--inquiry-button-height) overflow-y-auto rounded-[26px] py-[calc((var(--inquiry-button-height)_-_var(--text-body-default--line-height)_-_2px)/2)]! [scrollbar-width:none]' }
      : { type: kind === 'textarea' ? 'text' : kind, step: kind === 'number' ? 'any' : undefined,
          className: fieldClass + padding + ' text-ellipsis focus:text-clip' + (dateTime ? ' [&::-webkit-calendar-picker-indicator]:hidden' : '') +
            (kind === 'time' ? ' text-[length:calc(var(--text-body-default)_+_2px)]!' : '') })} />
    {dateTime ? <InquiryDateTimePicker kind={kind} label={fieldLabel} value={value} onSelect={onValueChange} /> :
      <FieldIcon aria-hidden="true" size={20}
        className="pointer-events-none absolute top-1/2 left-[20px] -translate-y-1/2 text-[#494949] group-has-aria-invalid:text-error" />}
    {canClear && <button type="button" aria-label={'Clear ' + fieldLabel}
      className="group/clear absolute top-1/2 right-2 grid size-10 min-h-10! -translate-y-1/2 cursor-pointer place-items-center rounded-full text-[#bdbdbd] hover:text-[#ffffff]"
      onMouseDown={event => event.preventDefault()}
      onClick={() => { onValueChange(''); input.current?.focus() }}>
      <span className="grid size-6 place-items-center rounded-full group-hover/clear:bg-surface-start motion-safe:transition-colors motion-safe:duration-(--motion-fast)">
        <CloseIcon aria-hidden="true" size={14} />
      </span>
    </button>}
  </div>
}

export default function InquiryQuestion({ field, value, change, reuse, error, attempt, placeholder, exampleDetails, followUp, hideLabel = false, emailEnabled = false, flipTopSize = false }) {
  const { id, label, type, required } = field
  const optionHelpId = useId()
  const [previewOption, setPreviewOption] = useState(null)
  const contactOptions = id === 'preferred'
  const hasPreview = Boolean(field.descriptions && !field.ratios)
  const preview = previewOption ?? (field.multiple ? value?.at(-1) : value)
  if (type === 'choice') return (
    <fieldset className="min-w-0" aria-describedby={error ? id + '-error' : undefined}>
      <legend className={['start', 'commission'].includes(id) ? 'sr-only' : 'mb-2 text-body-default font-medium'}>
        {label}{field.multiple && <span className="text-body-small font-regular text-[#bdbdbd]"> · Select all that apply</span>}
      </legend>
      <div className="grid gap-x-3 gap-y-2.5 sm:grid-cols-2">
        {field.options.map((option, index) => {
          const checked = field.multiple ? (value ?? []).includes(option) : value === option
          const ContactIcon = contactOptions ? contactOptionIcons[option] : undefined
          const ratio = field.ratios && previewRatios[option]
          const otherCommission = id === 'commission' && option === 'Other Commission'
          const description = field.descriptions?.[option]
          const helpId = description && !field.ratios ? `${optionHelpId}-${index}` : undefined
          const cardClass = `flex min-w-0 min-h-target cursor-pointer items-center gap-2.5 rounded-full border border-stroke-default hover:border-stroke-hover hover:bg-surface-start has-checked:border-action-focus/65 has-checked:bg-action/15 has-disabled:cursor-not-allowed has-disabled:opacity-50 motion-safe:transition-[background-color,border-color,scale] motion-safe:duration-(--motion-fast) motion-safe:active:scale-[.99] ${field.multiple ? 'py-[calc(0.5rem_-_4px)] pr-3 pl-[calc(1.25rem_+_2px)]' : 'px-3 py-2'} ${otherCommission && followUp ? 'h-[52px] self-start' : ''} ${contactOptions ? 'has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-action-focus' : ''}`
          const control = field.multiple ? <InquiryCheckbox name={id} value={option} checked={checked} className="order-last"
              aria-describedby={helpId}
              onChange={() => change(id, toggleChoice(value ?? [], option, field.exclusive))} />
              : <input type="radio" name={id} value={option} checked={checked} required={required} aria-describedby={helpId}
                className={contactOptions ? 'sr-only' : 'size-5 shrink-0 accent-action-focus appearance-none rounded-full border border-stroke-subtle bg-stroke-subtle checked:border-stroke-default checked:bg-action checked:shadow-[inset_0_0_0_3px_var(--color-stroke-subtle)] forced-colors:appearance-auto motion-safe:transition-colors motion-safe:duration-(--motion-fast)'}
                onChange={() => change(id, option)} />
          return <label key={option} className={cardClass}
            onMouseEnter={helpId ? () => setPreviewOption(option) : undefined}
            onMouseLeave={helpId ? () => setPreviewOption(null) : undefined}
            onFocus={helpId ? () => setPreviewOption(option) : undefined}
            onBlur={helpId ? () => setPreviewOption(null) : undefined}>
            {control}
            {(ratio || ContactIcon) && <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center text-[#eeeeee]">
              {ratio && <span className="h-3.5 rounded-xs border border-current" style={{ aspectRatio: ratio }} />}
              {ContactIcon && <ContactIcon size={26} strokeWidth={1.5} />}
            </span>}
            <span className={'min-w-0 flex-1 wrap-anywhere' + (contactOptions ? ' flex flex-wrap items-center gap-x-2 gap-y-1' : '')}>
              <span className={field.ratios ? 'inline' : 'inline-flex items-center gap-1.5'}>
                {id === 'style' && option === 'FlipTop Style' && <Star aria-hidden="true" size={16} className="shrink-0 fill-current text-action-focus" />}
                {option}
              </span>
              {contactOptions && option === 'Email' && (
                <span className="rounded-full border border-brand-primary bg-action/15 px-2 py-0.5 text-caption text-action-focus">
                  Recommended
                </span>
              )}
              {field.ratios && description && <small className="text-body-small whitespace-nowrap text-[#bdbdbd]"> [{description}]</small>}
              {id === 'format' && flipTopSize && option === 'Portrait' && <small className="ml-2 inline-block rounded-full border border-brand-primary bg-action/15 px-2 py-0.5 text-caption text-action-focus">FlipTop default</small>}
            </span>
            {helpId && <span id={helpId} hidden>{description}</span>}
          </label>
        })}
        {followUp}
      </div>
      {hasPreview && <p aria-hidden="true" className="mt-3 flex items-center gap-2 text-body-small text-[#bdbdbd]">
        <InfoCircleIcon size={20} className="shrink-0 text-action-focus" />
        <span>{field.descriptions[preview] ? <><span className="font-medium">{preview}</span> · {field.descriptions[preview]}</>
          : 'Preview a style by hovering or selecting it.'}</span>
      </p>}
      {error && <p key={attempt} id={id + '-error'} role="alert" className="mt-2 validation-shake" data-feedback="error">{error}</p>}
    </fieldset>
  )
  if (type === 'checkbox') return <div className="grid gap-4">
    <p id={id + '-local-preview'} className="flex items-start gap-2 text-body-small text-[#bdbdbd]">
      <InfoCircleIcon aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-info-text" />
      <span>{emailEnabled
        ? 'Your answers, contact details, and reference links will be sent to Carlo. The sending result opens in a new tab.'
        : <><strong className="font-medium text-info-text">Local preview.</strong> Your brief stays on this device. Nothing is sent to Carlo.</>}</span>
    </p>
    <section aria-labelledby={id + '-disclaimer'} className="grid gap-2.5 rounded-obsc-lg bg-(--inquiry-field-surface) px-4 py-4 sm:px-5">
      <h3 id={id + '-disclaimer'} className="text-body-default font-medium">PLEASE NOTE:</h3>
      {disclaimer.map(paragraph => <p key={paragraph} className="text-body-small text-[#bdbdbd]">{paragraph}</p>)}
    </section>
    <label className="flex min-h-target cursor-pointer items-start gap-3 py-2.5 text-body-default font-regular">
      <InquiryCheckbox required checked={!!value} className="mt-0.5"
        aria-invalid={error ? true : undefined}
        aria-describedby={id + '-local-preview' + (error ? ' ack-error' : '')}
        onChange={e => change(id, e.target.checked)} />
      <span>{label}</span>
    </label>
    {error && <p key={attempt} id="ack-error" role="alert" data-feedback="error" className="validation-shake">{error}</p>}
  </div>
  const hint = exampleDetails ? <>{field.helperText}<span className="mt-2 block">Example: {exampleDetails}</span></> : field.helperText
  return <div className="grid gap-1"><FormField
    label={<>{label}{!required && <span className="text-body-small font-regular text-info-text"> (optional)</span>}</>}
    labelClassName={hideLabel ? 'sr-only' : 'text-body-default font-medium'} requiredMarkClassName="text-error-text"
    required={!!required} helperText={hint}
    labelAction={hint && <InquiryTooltip label={label}>{hint}</InquiryTooltip>}
    error={error} errorIcon={DangerCircleIcon} submitted={attempt > 0} attempt={attempt}>
    {type === 'tags' ? (
      <MatchupField value={value ?? ''} placeholder={placeholder} onValueChange={next => change(id, next)} />
    ) : (
      <IconField kind={type} name={id} fieldLabel={label} value={value ?? ''} placeholder={placeholder}
        autoComplete={field.autoComplete ?? 'off'} onValueChange={next => change(id, next)} />
    )}
  </FormField>{reuse && !value && <button type="button" className="w-fit min-h-target text-action-focus underline" onClick={() => change(id,reuse)}>Use earlier answer</button>}</div>
}
