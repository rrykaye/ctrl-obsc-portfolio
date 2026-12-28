const variants = {
  neutral: 'bg-surface-start border-stroke-transparent',
  outline: 'border-stroke-default',
}
const sizes = {
  sm: 'px-2 py-1 text-caption',
  md: 'px-3 py-1 text-body-small',
  lg: 'px-4 py-2 text-body-default',
}

export default function Badge({ children, variant = 'neutral', size = 'md', className = '', ...props }) {
  return (
    <span {...props} className={['inline-flex max-w-full wrap-anywhere rounded-tag border-(length:--stroke-default)', variants[variant], sizes[size], className].join(' ')}>
      {children}
    </span>
  )
}

