import HomeTile from './HomeTile'
import RevealImage from '../../ui/RevealImage'
import { home } from '../../../data/home'
import styles from './Home.module.css'

export default function ProjectsCard() {
  return (
    <HomeTile item={home.projects}>
      <div className={styles.frame}>
        <RevealImage className={styles.showcase} src={home.projects.image} width="800" height="557" loading="lazy" alt="A selection of Carlo’s graphic design work" />
      </div>
    </HomeTile>
  )
}
