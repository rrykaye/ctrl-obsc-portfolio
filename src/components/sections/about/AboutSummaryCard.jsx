import { about } from '../../../data/about'
import { Card, Typography } from '../../ui'
import InstructionBanner from '../home/InstructionBanner'
import styles from './About.module.css'

export default function AboutSummaryCard() {
  return (
    <Card padding="none" className={styles.intro}>
      <Typography as="h2" variant="h3" weight="bold">{about.name}</Typography>
      <Typography>{about.biography}</Typography>
      <InstructionBanner className={styles.instruction} />
    </Card>
  )
}
