import { Children, cloneElement, useId, useLayoutEffect, useRef, useState } from 'react'
import { CircleAlert, CircleCheck, Info, TriangleAlert } from 'lucide-react'
import Icon from './Icon.jsx'

const icons = { error: CircleAlert, success: CircleCheck, warning: TriangleAlert, info: Info }

export default function FormField({
  label, htmlFor, required, helperText, error, success, warning, info,
  submitted = false, attempt = submitted, reserveFeedback = false, children, className = '',
  labelClassName = 'text-body-small font-medium', labelAction, requiredMarkClassName, errorIcon = icons.error,
}) {
  const generated = useId()
  const [touched, setTouched] = useState(false)
  const control = useRef(null)
  const previousAttempt = useRef(attempt)
  const child = Children.only(children)
  const props = child.props
  const id = htmlFor || props.id || generated
  const isRequired = required ?? props.required
  const messages = { error, warning, success, info }
  const tone = !props.disabled && Object.keys(messages).find(key => messages[key])
  const feedback = tone === 'error' && !touched && !submitted ? undefined : tone
  const invalid = feedback === 'error'
  const description = [
    props['aria-describedby'], helperText && id + '-hint', feedback && id + '-feedback',
  ].filter(Boolean).join(' ')

  // An attempt changes only on submit. Editing and blurring never replay the shake.
  useLayoutEffect(() => {
    const changed = previousAttempt.current !== attempt
    previousAttempt.current = attempt
    if (!changed || !attempt || !invalid) return
    const node = control.current
    node.classList.remove('validation-shake')
    void node.offsetWidth
    node.classList.add('validation-shake')
    return () => node.classList.remove('validation-shake')
  }, [attempt, invalid])

  const fieldLabel = <label htmlFor={id} className={labelClassName}>
    {label}{isRequired && <span aria-hidden="true" className={requiredMarkClassName}> *</span>}
  </label>

  return (
    <div className={'grid min-w-0 content-start gap-2 wrap-anywhere ' + className}>
      {labelAction ? <div className="flex items-center justify-between gap-2">{fieldLabel}{labelAction}</div> : fieldLabel}
      <div ref={control} className="min-w-0">
        {cloneElement(child, {
          id,
          required: isRequired,
          'aria-describedby': description || undefined,
          'aria-invalid': invalid || props['aria-invalid'],
          ...(typeof child.type !== 'string' && {
            invalid: invalid || props.invalid,
            feedback: feedback || props.feedback,
          }),
          onBlur(event) {
            setTouched(true)
            props.onBlur?.(event)
          },
        })}
      </div>
      {helperText && <p className={labelAction ? 'sr-only' : 'text-body-small'} id={id + '-hint'}>{helperText}</p>}
      {feedback ? (
        <p id={id + '-feedback'} role={invalid ? 'alert' : 'status'} data-feedback={feedback}
          className="flex items-start gap-2 text-body-small">
          <Icon icon={invalid ? errorIcon : icons[feedback]} size="md" />
          <span>{messages[feedback]}</span>
        </p>
      ) : reserveFeedback && <span aria-hidden="true" className="h-5" />}
    </div>
  )
}
