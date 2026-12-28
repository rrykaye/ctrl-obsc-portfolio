const colors = {
  subtle: 'border-stroke-subtle',
  default: 'border-stroke-default',
  emphasis: 'border-stroke-hover',
}

export default function Divider({ orientation = 'horizontal', color = 'subtle', className = '' }) {
  const vertical = orientation === 'vertical'
  const styles = [
    'shrink-0',
    vertical ? 'self-stretch border-l-(length:--stroke-default)' : 'w-full border-t-(length:--stroke-default)',
    colors[color],
    className,
  ].join(' ')

  return vertical
    ? <span role="separator" aria-orientation="vertical" className={styles} />
    : <hr className={styles} />
}
