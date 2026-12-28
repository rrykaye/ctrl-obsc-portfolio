import { SocialLink } from '../../ui'
import HomeTile from './HomeTile'
import viber from '../../../assets/credentials/viber.png'
import { home } from '../../../data/home'
import styles from './Home.module.css'

export default function SocialProfilesCard({ summary = false, includeViber, animateArtwork = false }) {
  return (
    <HomeTile item={home.profiles} summary={summary} className={styles.tall} animateArtwork={animateArtwork}>
      <div className={styles.frame} data-three-profiles={includeViber || undefined}>
        {home.profiles.links.map(link => (
          <SocialLink key={link.platform} {...link} className={styles.social} />
        ))}
        {includeViber && <SocialLink platform="Viber" iconSrc={viber} className={styles.social} />}
      </div>
    </HomeTile>
  )
}

