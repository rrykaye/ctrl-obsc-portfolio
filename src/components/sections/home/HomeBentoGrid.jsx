import ProfileCard from './ProfileCard'
import InstructionBanner from './InstructionBanner'
import CredentialsCard from './CredentialsCard'
import ProjectsCard from './ProjectsCard'
import ServicesCard from './ServicesCard'
import SocialProfilesCard from './SocialProfilesCard'
import ExperienceCard from './ExperienceCard'
import ContactCTA from './ContactCTA'
import styles from './Home.module.css'

export default function HomeBentoGrid() {
  const [paused, setPaused] = useState(false)
  return (
    <div className={styles.home} data-motion-paused={paused}>
      <div className={styles.grid}>
        <ProfileCard />
        <InstructionBanner />
        <CredentialsCard animateArtwork />
        <ProjectsCard />
        <ServicesCard />
        <SocialProfilesCard animateArtwork />
        <ExperienceCard />
        <ContactCTA animateArtwork />
      </div>
      <div className="mt-3 flex justify-end motion-reduce:hidden">
        <IconButton variant="ghost" size="sm" icon={paused ? Play : Pause}
          aria-label={paused ? 'Resume decorative animations' : 'Pause decorative animations'}
          onClick={() => setPaused(previous => !previous)} />
      </div>
    </div>
  )
}
import { useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { IconButton } from '../../ui'
