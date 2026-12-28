import { useEffect, useId, useRef, useState } from 'react'
import styles from './FormControl.module.css'

export default function Textarea({
  value, defaultValue, rows = 5, maxLength, showCounter = false, resizable = true,
  invalid, valid, feedback, onChange, className = '', ...props
}) {
  const counterId = useId()
  const wrapper = useRef(null)
  const [count, setCount] = useState(() => String(defaultValue ?? '').length)

  useEffect(() => {
    if (!showCounter || value !== undefined) return
    const field = wrapper.current.querySelector('textarea')
    const form = field.form
    const resetCount = () => queueMicrotask(() => setCount(field.value.length))
    form?.addEventListener('reset', resetCount)
    return () => form?.removeEventListener('reset', resetCount)
  }, [showCounter, value])

  return (
    <div ref={wrapper} className="grid min-w-0 gap-1">
      <textarea
        {...props}
        rows={rows}
        maxLength={maxLength}
        value={value}
        defaultValue={defaultValue}
        onChange={event => {
          if (showCounter && value === undefined) setCount(event.target.value.length)
          onChange?.(event)
        }}
        aria-invalid={invalid ?? props['aria-invalid']}
        data-tone={feedback ?? (valid ? 'success' : undefined)}
        aria-describedby={[props['aria-describedby'], showCounter && counterId].filter(Boolean).join(' ') || undefined}
        className={[styles.control, 'max-w-full wrap-anywhere py-2', resizable ? 'resize-y' : 'resize-none', className].join(' ')}
      />
      {showCounter && (
        <span id={counterId} className="text-right text-caption">
          {value === undefined ? count : String(value).length}{maxLength != null && ' / ' + maxLength} characters
        </span>
      )}
    </div>
  )
}
