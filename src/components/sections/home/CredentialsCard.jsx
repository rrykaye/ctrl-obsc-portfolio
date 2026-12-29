import HomeTile from './HomeTile'
import { home } from '../../../data/home'
import styles from './Home.module.css'

export default function CredentialsCard({ summary = false, animateArtwork = false }) {
  return (
    <HomeTile item={home.credentials} summary={summary} animateArtwork={animateArtwork}>
      <img className={styles.faces} data-theme-ink src={home.credentials.image} width="800" height="800" loading="lazy" alt="" />
    </HomeTile>
  )
}
