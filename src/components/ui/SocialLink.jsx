import { useState } from 'react'
import Icon from './Icon.jsx'

const sizes = { sm: 'size-target', md: 'size-12', lg: 'size-14' }
const icons = { sm: 'size-icon-sm', md: 'size-icon-md', lg: 'size-icon-lg' }

export default function SocialLink({
  platform, href, icon, iconSrc, 'aria-label': label, size = 'md', newTab = true, className = '',
}) {
  const [failed, setFailed] = useState(null)
  const classes = [
    'inline-grid shrink-0 place-items-center rounded-social bg-surface-start border-(length:--stroke-default) border-stroke-default',
    href && 'interactive scale-press hover:border-stroke-hover active:bg-action-pressed',
    sizes[size], className,
  ].filter(Boolean).join(' ')
  const name = label || platform
  const content = iconSrc && iconSrc !== failed
    ? <img src={iconSrc} alt="" data-light-purple className={icons[size] + ' object-contain'} onError={() => setFailed(iconSrc)} />
    : icon
      ? <Icon icon={icon} size={size} />
      : <span aria-hidden="true" className="text-caption">{platform.slice(0, 2).toUpperCase()}</span>

  if (!href) return <span role="img" aria-label={name} className={classes}>{content}</span>
  return (
    <a href={href} aria-label={name} className={classes}
      target={newTab ? '_blank' : undefined} rel={newTab ? 'noopener noreferrer' : undefined}>
      {content}
    </a>
  )
}
