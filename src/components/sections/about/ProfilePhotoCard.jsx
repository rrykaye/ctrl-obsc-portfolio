import { about } from '../../../data/about'
import RevealImage from '../../ui/RevealImage'
import { Card } from '../../ui'
import styles from './About.module.css'

export default function ProfilePhotoCard() {
  return (
    <Card padding="md" className={styles.photo}>
      <RevealImage src={about.portrait} alt={'Portrait of ' + about.name} width="533" height="800" fetchPriority="high" />
    </Card>
  )
}
