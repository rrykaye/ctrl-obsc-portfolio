const sizes = {
  xs: 'size-icon-xs', sm: 'size-icon-sm', md: 'size-icon-md',
  lg: 'size-icon-lg', xl: 'size-icon-xl', '2xl': 'size-icon-2xl',
}

export default function Icon({
  icon: Glyph, size = 'lg', strokeWidth, 'aria-label': label,
  decorative = !label, className = '',
}) {
  return (
    <Glyph
      className={sizes[size] + ' ' + className}
      style={{ strokeWidth }}
      focusable="false"
      aria-hidden={decorative || undefined}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : label}
    />
  )
}
