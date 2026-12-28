import { useHref } from 'react-router-dom'
import RevealImage from '../../ui/RevealImage'
import { Card, Typography } from '../../ui'
import { SymbolMark } from './HomeTile'
import { home } from '../../../data/home'
import styles from './Home.module.css'

export default function ProfileCard() {
  const profile = home.profile
  return (
    <Card padding="none" className={styles.profile} href={useHref(profile.to)} linkLabel="About Carlo Bascuña">
      <RevealImage className={styles.portrait} src={profile.portrait} alt="Portrait of Carlo Bascuña against a purple background" width="533" height="800" fetchPriority="high" />
      <div>
        <Typography variant="body-small" className={styles.eyebrow}>{profile.role}</Typography>
        <Typography as="h1" variant="h3" weight="bold">{profile.name}</Typography>
        <Typography>{profile.description}</Typography>
      </div>
      <SymbolMark />
    </Card>
  )
}
