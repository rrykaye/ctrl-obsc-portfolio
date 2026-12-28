import Card from './Card.jsx'
import Typography from './Typography.jsx'

export default function BentoCard({
  title, subtitle, children, media, navigationIcon, showNavigation = Boolean(navigationIcon),
  showTitle = true, showSubtitle = true, href, to, interactive = Boolean(href || to),
  newTab, 'aria-label': label, className = '', ...props
}) {
  const destination = interactive && (href || to)
  const name = label || title || subtitle
  if (destination && !name) throw new Error('Linked BentoCard requires a title or aria-label')

  return (
    <Card
      {...props}
      href={destination}
      newTab={newTab}
      linkLabel={name}
      className={'flex flex-col gap-content-gap ' + className}
    >
      {media && <div className="min-w-0">{media}</div>}
      <div className="mt-auto flex items-end justify-between gap-content-gap">
        <div className="grid min-w-0 gap-1">
          {showSubtitle && subtitle && (
            <Typography variant="caption" className="uppercase tracking-widest">{subtitle}</Typography>
          )}
          {showTitle && title && (
            <Typography as="h3" variant="h4" weight="semibold">{title}</Typography>
          )}
          {children}
        </div>
        {showNavigation && (
          <span aria-hidden="true" className="flex min-h-icon-lg min-w-icon-xl shrink-0 items-center">
            {navigationIcon}
          </span>
        )}
      </div>
    </Card>
  )
}
