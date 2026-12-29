import { useHref } from 'react-router-dom'
import { Card, Typography } from '../../ui'
import { SymbolMark } from './HomeTile'
import { home } from '../../../data/home'
import styles from './Home.module.css'

export default function ContactCTA({ reverseSpiral = false, showSpiral = true, decoration, className = '', animateArtwork = false }) {
  return (
    <Card padding="none" data-animate-artwork={animateArtwork || undefined} className={`${styles.cta} ${className}`} href={useHref(home.contact.to)} linkLabel="Let’s work together">
      {showSpiral && <div className={styles.coil} data-reverse={reverseSpiral || undefined}><img data-theme-ink src={home.contact.spiral} alt="" loading="lazy" width="800" height="800" /></div>}
      <img className={styles.drip} data-light-brand src={home.contact.drip} alt="" loading="lazy" width="800" height="800" />
      <Typography as="h2" variant="h3" weight="bold">Let’s<br />work <span>together.</span></Typography>
      {decoration ?? <SymbolMark />}
    </Card>
  )
}


