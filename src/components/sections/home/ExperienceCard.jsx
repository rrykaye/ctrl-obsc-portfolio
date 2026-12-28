import HomeTile from './HomeTile'
import { home } from '../../../data/home'
import styles from './Home.module.css'

export default function ExperienceCard() {
  const { years, image } = home.experience
  return (
    <HomeTile item={home.experience} className={styles.tall} label={years + ' years of experience — Credentials'} animateArtwork>
      <div className={styles.frame}>
        <img src={image} width="799" height="345" loading="lazy" alt="" className={styles.art} />
        <span className={styles.years}>{years}</span>
      </div>
    </HomeTile>
  )
}
