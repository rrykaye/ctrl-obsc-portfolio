import Icon from './Icon.jsx'
import styles from './FormControl.module.css'

const sizes = { sm: 'h-9', md: 'h-11', lg: 'h-12' }

export default function Input({
  type = 'text', size = 'md', leadingIcon, trailingIcon,
  invalid, valid, feedback, className = '', ...props
}) {
  const field = (
    <input
      {...props}
      type={type}
      aria-invalid={invalid ?? props['aria-invalid']}
      data-tone={feedback ?? (valid ? 'success' : undefined)}
      className={[
        styles.control, sizes[size], leadingIcon && 'pl-10', trailingIcon && 'pr-10', className,
      ].filter(Boolean).join(' ')}
    />
  )

  if (!leadingIcon && !trailingIcon) return field
  return (
    <div className="relative flex min-w-0 items-center">
      {leadingIcon && <Icon icon={leadingIcon} size="md" className="pointer-events-none absolute left-3" />}
      {field}
      {trailingIcon && <Icon icon={trailingIcon} size="md" className="pointer-events-none absolute right-3" />}
    </div>
  )
}
