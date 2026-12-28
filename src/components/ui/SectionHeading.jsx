import Typography from './Typography.jsx'

const alignments = {
  left: 'items-start text-left', center: 'items-center text-center', right: 'items-end text-right',
}

export default function SectionHeading({
  title, description, align = 'left', illustration, level = 2, variant = 'h2', className = '',
}) {
  return (
    <header className={['flex min-w-0 flex-col gap-content-gap wrap-anywhere', alignments[align], className].join(' ')}>
      {illustration && <div aria-hidden="true" className="max-w-full">{illustration}</div>}
      <Typography as={'h' + level} variant={variant} weight="bold">{title}</Typography>
      {description && <Typography className="max-w-prose">{description}</Typography>}
    </header>
  )
}
