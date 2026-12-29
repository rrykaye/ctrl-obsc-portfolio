import { useHref } from 'react-router-dom'
import { Card, Typography } from '../../ui'
import { home } from '../../../data/home'
import styles from './Home.module.css'

export function SymbolMark() {
  return <img data-theme-ink src={home.symbol} alt="" width="799" height="562" className={styles.symbol} />
}

export default function HomeTile({ item, children, summary = false, className = '', label = item.title, animateArtwork = false }) {
  const href = useHref(item.to || '.')
  return (
    <Card padding="none" data-summary={summary || undefined} data-animate-artwork={animateArtwork || undefined} className={styles.tile + ' ' + className}
      href={item.to ? href : undefined} linkLabel={label}>
      <div className={styles.media}>{children}</div>
      <div className={styles.caption}>
        <div>
          {!summary && <Typography variant="caption" className={styles.eyebrow}>{item.eyebrow}</Typography>}
          <Typography as="h2" variant={summary ? 'body-small' : 'h5'} weight={summary ? 'regular' : 'semibold'}>{item.title}</Typography>
        </div>
        {item.to && <SymbolMark />}
      </div>
    </Card>
  )
}
