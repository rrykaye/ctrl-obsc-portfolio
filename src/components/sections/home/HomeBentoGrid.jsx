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
  return (
    <div className={styles.home}>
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
    </div>
  )
}
