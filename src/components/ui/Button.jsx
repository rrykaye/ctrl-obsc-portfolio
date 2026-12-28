import { Hourglass } from 'lucide-react'
import Icon from './Icon.jsx'

const variants = {
  primary: 'action-primary hover:bg-action-hover active:bg-action-pressed',
  secondary: 'bg-surface-start hover:bg-stroke-default active:bg-surface-end',
  outline: 'border-stroke-default hover:border-stroke-hover active:bg-surface-start',
  ghost: 'hover:bg-surface-start active:bg-surface-end',
}

const sizes = {
  sm: 'min-h-8 px-3 text-body-small',
  md: 'min-h-10 px-4 text-body-default',
  lg: 'min-h-12 px-6 text-body-large',
}

export default function Button({
  children, variant = 'primary', size = 'md', leftIcon, rightIcon,
  disabled = false, loading = false, loadingIcon = Hourglass, fullWidth = false, type = 'button',
  href, className = '', iconOnly = false, shape = 'rounded', ...props
}) {
  const blocked = disabled || loading
  const link = href != null
  const Element = link ? 'a' : 'button'
  const semantics = link
    ? blocked
      ? { role: 'link', 'aria-disabled': true, tabIndex: -1, onClick: undefined, onKeyDown: undefined }
      : { href }
    : { type, disabled: blocked }

  const classes = [
    'interactive relative inline-flex max-w-full items-center justify-center font-medium border-(length:--stroke-default)',
    shape === 'circle' ? 'rounded-obsc-full' : 'rounded-button',
    iconOnly ? (size === 'lg' ? 'size-12' : 'size-target') : sizes[size],
    iconOnly ? '' : fullWidth ? 'w-full' : 'w-fit',
    blocked ? 'bg-action-disabled text-action-muted pointer-events-none' : variants[variant] + ' cursor-pointer scale-press',
    blocked || variant !== 'outline' ? 'border-stroke-transparent' : '',
    'aria-pressed:border-stroke-active aria-pressed:shadow-brand-glow',
    className,
  ]

  return (
    <Element {...props} {...semantics} aria-busy={loading || props['aria-busy']} className={classes.join(' ')}>
      <span className={'inline-flex min-w-0 items-center justify-center gap-2 wrap-anywhere' + (loading ? ' opacity-0' : '')}>
        {leftIcon && <Icon icon={leftIcon} size={size} />}
        {children}
        {rightIcon && <Icon icon={rightIcon} size={size} />}
      </span>
      {loading && <Icon icon={loadingIcon} size={size} className="absolute" />}
    </Element>
  )
}
