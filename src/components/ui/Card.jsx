import styles from './Card.module.css'

const surfaces = {
  default: 'bg-card',
  outlined: 'bg-card border-(length:--stroke-default) border-stroke-default',
  transparent: 'bg-transparent',
}

const paddings = {
  none: 'p-0', sm: 'p-3', default: 'p-card-padding', md: 'p-4', lg: 'p-6',
}

const radii = {
  none: 'rounded-none', sm: 'rounded-obsc-sm', md: 'rounded-obsc-md',
  lg: 'rounded-obsc-lg', xl: 'rounded-obsc-xl', '2xl': 'rounded-obsc-2xl',
  bento: 'rounded-bento', '3xl': 'rounded-obsc-3xl',
}

export default function Card({
  as: Element = 'div', variant = 'default', padding = 'default', radius = 'bento',
  href, linkLabel, newTab = false, children, className = '', ...props
}) {
  const classes = [
    'min-w-0 wrap-anywhere', surfaces[variant], paddings[padding], radii[radius],
    href && styles.linked, className,
  ].filter(Boolean).join(' ')

  return (
    <Element {...props} className={classes}>
      {/* A sibling link keeps actions in the card outside the navigation target. */}
      {href && (
        <a
          href={href}
          aria-label={linkLabel}
          target={newTab ? '_blank' : undefined}
          rel={newTab ? 'noopener noreferrer' : undefined}
          className={styles.destination + ' interactive absolute inset-0 z-10 rounded-[inherit] hover:shadow-brand-glow active:bg-action/10'}
        />
      )}
      {children}
    </Element>
  )
}

