import { about } from '../../../data/about'
import { Typography } from '../../ui'
import AboutSummaryCard from './AboutSummaryCard'
import ProfilePhotoCard from './ProfilePhotoCard'
import styles from './About.module.css'

export default function SelfSummary() {
  return (
    <section className={styles.summary}>
      <Typography as="h1" variant="h1" weight="bold" className={styles.heading}>
        {about.heading}
      </Typography>
      <ProfilePhotoCard />
      <AboutSummaryCard />
    </section>
  )
}

