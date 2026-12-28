import { useState } from 'react'
import RevealImage from './RevealImage.jsx'
import Badge from './Badge.jsx'
import Card from './Card.jsx'
import Typography from './Typography.jsx'

const ratios = { portrait: '4 / 5', landscape: '16 / 9', square: '1 / 1', auto: 'auto' }

export default function ProjectCard({
  title, thumbnail, alt, categories = [], slug, description, aspectRatio = 'auto',
  headingAs = 'h3', titleAction, fit = 'contain', priority = false, href, to, newTab, className = '',
}) {
  const [failed, setFailed] = useState(null)
  const ratio = ratios[aspectRatio] ?? aspectRatio
  return (
    <Card as="article" data-slug={slug} href={href || to} linkLabel={title} newTab={newTab}
      className={'flex flex-col gap-content-gap ' + className}>
      <div className="relative grid overflow-hidden rounded-thumbnail bg-background" style={{ aspectRatio: ratio }}>
        {thumbnail && thumbnail !== failed ? (
          <RevealImage
            src={thumbnail}
            alt={alt ?? title}
            loading={priority ? 'eager' : 'lazy'}
            onError={() => setFailed(thumbnail)}
            className={[
              'min-h-0 w-full', ratio === 'auto' ? 'h-auto' : 'absolute inset-0 h-full',
              fit === 'cover' ? 'object-cover' : 'object-contain',
            ].join(' ')}
          />
        ) : (
          <Typography variant="body-small" className="place-self-center p-4 text-center">
            Artwork unavailable
          </Typography>
        )}
      </div>
      <div className="grid gap-2">
        {categories.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {categories.map(category => <Badge key={category} data-category={category} size="sm" variant="outline">{category}</Badge>)}
          </div>
        )}
        <Typography as={headingAs} variant="h6" weight="bold" className="uppercase">{title}{titleAction}</Typography>
        {description && <Typography variant="body-small">{description}</Typography>}
      </div>
    </Card>
  )
}



