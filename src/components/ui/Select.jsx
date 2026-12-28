import { useRef } from 'react'
import * as SelectPrimitive from '@radix-ui/react-select'
import { CheckIcon } from '@solar-icons/react/linear/check'
import { AltArrowDownIcon } from '@solar-icons/react/linear/alt-arrow-down'
import Icon from './Icon.jsx'
import styles from './FormControl.module.css'

export default function Select({
  options = [], placeholder, value, defaultValue, showIndicator = true,
  name, form, autoComplete, disabled, required, onChange, onBlur,
  invalid, valid, feedback, className = '', ...props
}) {
  const wrapper = useRef(null)
  const initial = defaultValue ?? (placeholder ? '' : options.find(option => !option.disabled)?.value)
  const items = placeholder && !required && !options.some(option => option.value === '')
    ? [{ value: '', label: placeholder }, ...options]
    : options

  // Radix emits a native select change inside forms. Standalone triggers have no
  // native select, so supply the same target.value and target.name contract.
  function handleValue(next) {
    if (!wrapper.current.querySelector('select') && onChange) {
      const target = { name, value: next }
      onChange({ type: 'change', target, currentTarget: target })
    }
  }

  return (
    <div ref={wrapper} data-select="" className="min-w-0" onChange={onChange}
      onInvalidCapture={event => {
        event.preventDefault()
        wrapper.current.querySelector('[role="combobox"]').focus()
      }}>
      <SelectPrimitive.Root name={name} form={form} autoComplete={autoComplete}
        required={required} disabled={disabled}
        value={value === undefined ? undefined : String(value)}
        defaultValue={initial === undefined ? undefined : String(initial)}
        onValueChange={handleValue}>
        <SelectPrimitive.Trigger
          {...props}
          onBlur={event => {
            if (event.currentTarget.dataset.state !== 'open') onBlur?.(event)
          }}
          aria-invalid={invalid ?? props['aria-invalid']}
          data-tone={feedback ?? (valid ? 'success' : undefined)}
          className={[styles.control, 'flex min-h-11 items-center justify-between gap-2 py-2 text-left wrap-anywhere', className].join(' ')}
        >
          <SelectPrimitive.Value placeholder={placeholder} />
          {showIndicator && <Icon icon={AltArrowDownIcon} size="sm" className={styles.chevron + ' shrink-0 text-action-focus'} />}
        </SelectPrimitive.Trigger>
        <SelectPrimitive.Portal>
          <SelectPrimitive.Content position="popper" sideOffset={6} collisionPadding={12}
            className={styles.panel + ' z-50 overflow-hidden rounded-obsc-lg border border-stroke-default bg-surface-end shadow-obsc-lg'}>
            <SelectPrimitive.Viewport className="p-1">
              {items.map(option => (
                <SelectPrimitive.Item key={option.value} value={String(option.value)} disabled={option.disabled}
                  className={styles.option + ' flex min-h-10 cursor-pointer items-center justify-between gap-2 rounded-obsc-sm px-3 py-2 text-body-small wrap-anywhere outline-none data-disabled:cursor-not-allowed data-highlighted:bg-stroke-default data-[state=checked]:bg-action/20 data-[state=checked]:text-action-focus data-[state=checked]:data-highlighted:bg-action/45 motion-safe:transition-colors motion-safe:duration-(--motion-fast)'}>
                  <SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>
                  <SelectPrimitive.ItemIndicator>
                    <Icon icon={CheckIcon} size="sm" />
                  </SelectPrimitive.ItemIndicator>
                </SelectPrimitive.Item>
              ))}
            </SelectPrimitive.Viewport>
          </SelectPrimitive.Content>
        </SelectPrimitive.Portal>
      </SelectPrimitive.Root>
    </div>
  )
}
