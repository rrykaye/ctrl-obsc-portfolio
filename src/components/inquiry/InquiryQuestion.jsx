import { CheckIcon } from '@solar-icons/react/linear/check'
import { useId, useState } from 'react'
import { DangerCircleIcon } from '@solar-icons/react/bold/danger-circle'
import { InfoCircleIcon } from '@solar-icons/react/bold/info-circle'
import { CameraSquareIcon } from '@solar-icons/react/linear/camera-square'
import { ChatRoundDotsIcon } from '@solar-icons/react/linear/chat-round-dots'
import { LetterIcon as LetterOutlineIcon } from '@solar-icons/react/linear/letter'
import { PhoneIcon as PhoneOutlineIcon } from '@solar-icons/react/linear/phone'
import { Star } from 'lucide-react'
import { FormField } from '../ui'
import { disclaimer, toggleChoice } from '../../data/posterInquiry'
import InquiryTooltip from './InquiryTooltip'
import MatchupField from './MatchupField'
import InquiryTextControl from './InquiryTextControl'
import InquiryHighlight from './InquiryHighlight'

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


export default function InquiryQuestion({ field, value, change, reuse, error, attempt, placeholder, exampleDetails, followUp, hideLabel = false, emailEnabled = false, flipTopSize = false }) {
  const { id, label, type, required } = field
  const optionHelpId = useId()
  const [previewOption, setPreviewOption] = useState(null)
  const contactOptions = id === 'preferred'
  const hasPreview = Boolean(field.descriptions && !field.ratios)
  const preview = previewOption ?? (field.multiple ? value?.at(-1) : value)
  if (type === 'choice') return (
    <fieldset className="min-w-0" aria-labelledby={optionHelpId + '-label'} aria-describedby={error ? id + '-error' : undefined}>
      <legend className={['start', 'commission'].includes(id) ? 'sr-only' : 'mb-2 w-full text-body-default font-medium'}>
        <span className="flex items-center justify-between gap-2">
          <span id={optionHelpId + '-label'}>
            {label}{field.multiple && <span className="text-body-small font-regular text-(--color-interface-muted)"> · Select all that apply</span>}
          </span>
          {field.multiple && <button type="button" aria-disabled={!value?.length}
            className="min-h-8! shrink-0 cursor-pointer rounded-full px-2 text-body-small font-regular text-action-focus aria-disabled:cursor-default aria-disabled:opacity-50 hover:bg-action/20 aria-disabled:hover:bg-transparent"
            onClick={() => { if (value?.length) change(id, []) }}>
            Unselect all
          </button>}
        </span>
      </legend>
      <div className="grid gap-x-3 gap-y-2.5 sm:grid-cols-2">
        {field.options.map((option, index) => {
          const checked = field.multiple ? (value ?? []).includes(option) : value === option
          const ContactIcon = contactOptions ? contactOptionIcons[option] : undefined
          const ratio = field.ratios && previewRatios[option]
          const featuredService = id === 'commission' && option === 'Battle Rap Poster'
          const otherCommission = id === 'commission' && option === 'Other Commission'
          const description = field.descriptions?.[option]
          const helpId = description && !field.ratios ? `${optionHelpId}-${index}` : undefined
          const cardClass = `flex min-w-0 min-h-target cursor-pointer items-center gap-2.5 rounded-full border border-stroke-default bg-(--inquiry-choice-surface) hover:border-stroke-hover hover:bg-(--inquiry-choice-hover) has-checked:border-action-focus/65 has-checked:bg-action/15 has-disabled:cursor-not-allowed has-disabled:opacity-50 motion-safe:transition-[background-color,border-color,scale] motion-safe:duration-(--motion-fast) motion-safe:active:scale-[.99] ${field.multiple ? 'py-[calc(0.5rem_-_4px)] pr-3 pl-[calc(1.25rem_+_2px)]' : 'px-3 py-2'} ${otherCommission && followUp ? 'h-[52px] self-start' : ''} ${contactOptions ? 'has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-action-focus' : ''}`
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
            {(ratio || ContactIcon) && <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center text-(--color-interface-text)">
              {ratio && <span className="h-3.5 rounded-xs border border-current" style={{ aspectRatio: ratio }} />}
              {ContactIcon && <ContactIcon size={26} strokeWidth={1.5} />}
            </span>}
            <span className={'min-w-0 flex-1 wrap-anywhere' + (contactOptions || featuredService ? ' flex flex-wrap items-center gap-x-2 gap-y-1' : '')}>
              <span className={field.ratios ? 'inline' : 'inline-flex items-center gap-1.5'}>
                {option}
                {id === 'style' && option === 'FlipTop Style' && <Star aria-hidden="true" size={16} className="shrink-0 fill-current text-action-focus" />}
              </span>
              {contactOptions && option === 'Email' && (
                <InquiryHighlight>Recommended</InquiryHighlight>
              )}
              {featuredService && <InquiryHighlight>Most requested</InquiryHighlight>}
              {field.ratios && description && <small className="text-body-small whitespace-nowrap text-(--color-interface-muted)"> [{description}]</small>}
              {id === 'format' && flipTopSize && option === 'Portrait' && <span className="ml-2 inline-block"><InquiryHighlight>Battle Rap Poster default</InquiryHighlight></span>}
            </span>
            {helpId && <span id={helpId} hidden>{description}</span>}
          </label>
        })}
        {followUp}
      </div>
      {hasPreview && <p aria-hidden="true" className="mt-3 flex items-center gap-2 text-body-small text-(--color-interface-muted)">
        <InfoCircleIcon size={20} className="shrink-0 text-info-text" />
        <span>{field.descriptions[preview] ? <><span className="font-medium">{preview}</span> · {field.descriptions[preview]}</>
          : 'Preview a style by hovering or selecting it.'}</span>
      </p>}
      {error && <p key={attempt} id={id + '-error'} role="alert" className="mt-2 validation-shake" data-feedback="error">{error}</p>}
    </fieldset>
  )
  if (type === 'checkbox') return <div className="grid gap-4">
    <p id={id + '-local-preview'} className="flex items-start gap-2 text-body-small text-(--color-interface-muted)">
      <InfoCircleIcon aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-info-text" />
      <span>{emailEnabled
        ? 'Your answers, contact details, and reference links will be sent to Carlo. The sending result opens in a new tab.'
        : <><strong className="font-medium text-info-text">Local preview.</strong> Your brief stays on this device. Nothing is sent to Carlo.</>}</span>
    </p>
    <section aria-labelledby={id + '-disclaimer'} className="grid gap-2.5 rounded-obsc-lg bg-(--inquiry-field-surface) px-4 py-4 sm:px-5">
      <h3 id={id + '-disclaimer'} className="text-body-default font-medium">PLEASE NOTE:</h3>
      {disclaimer.map(paragraph => <p key={paragraph} className="text-body-small text-(--color-interface-muted)">{paragraph}</p>)}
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
      <InquiryTextControl kind={type} name={id} fieldLabel={label} value={value ?? ''} placeholder={placeholder}
        autoComplete={field.autoComplete ?? 'off'} onValueChange={next => change(id, next)} />
    )}
  </FormField>{reuse && !value && <button type="button" className="w-fit min-h-target text-action-focus underline" onClick={() => change(id,reuse)}>Use earlier answer</button>}</div>
}
