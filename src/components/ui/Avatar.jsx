import { useState } from 'react'
import RevealImage from './RevealImage.jsx'

const sizes = {
  sm: 'size-10 text-body-small', md: 'size-14 text-body-default',
  lg: 'size-20 text-h4', xl: 'size-27 text-h3',
}

export default function Avatar({
  src, alt, size = 'md', shape = 'circle', initials, className = '',
}) {
  const [failed, setFailed] = useState(null)
  const classes = [
    'inline-grid shrink-0 place-items-center overflow-hidden bg-surface-start font-medium',
    sizes[size], shape === 'circle' ? 'rounded-obsc-full' : 'rounded-profile', className,
  ].join(' ')
  const fallback = initials || alt?.trim().split(/\s+/).slice(0, 2).map(word => word[0]).join('').toUpperCase()

  return (
    <span className={classes}>
      {src && src !== failed ? (
        <RevealImage src={src} alt={alt ?? initials ?? ''} onError={() => setFailed(src)} className="min-h-0 min-w-0 size-full object-cover" />
      ) : (
        <span role={alt ? 'img' : undefined} aria-label={alt || undefined} aria-hidden={alt === '' || undefined}>
          {fallback}
        </span>
      )}
    </span>
  )
}

