import { useState } from 'react'
import { Pause, Play } from 'lucide-react'
import leftHand from '../assets/services/hand-left.png'
import rightHand from '../assets/services/hand-right.png'
import smileys from '../assets/services/smileys.png'
import eyes from '../assets/services/eyes.png'
import CredentialsCard from '../components/sections/home/CredentialsCard'
import ContactCTA from '../components/sections/home/ContactCTA'
import SocialProfilesCard from '../components/sections/home/SocialProfilesCard'
import { Card, IconButton, Typography } from '../components/ui'
import { home } from '../data/home'
import styles from './Services.module.css'

const categories = ['Brand Identity', 'Illustrations', 'Poster Designs', 'Publication', 'Social Media']

const descriptions = [
  ['Brand Identity', 'Brand identity projects focused on building distinct visual systems that communicate a brand’s personality, values, and purpose.'],
  ['Social Media', 'SocMed designs created to capture attention, communicate ideas, and maintain a consistent visual presence across digital platforms.'],
  ['Poster Designs', 'Poster designs that turn ideas, stories, and messages into bold visual compositions made to catch attention and leave an impression.'],
  ['Publication', 'Publication designs that organize information through purposeful layouts, typography, and visual storytelling.'],
]

export default function Services() {
  const [paused, setPaused] = useState(false)

  return (
    <div className={styles.page} data-motion-paused={paused}>
      <div className={styles.overview}>
        <img className={styles.coil} src={home.contact.spiral} alt="" />
        <div className={styles.coilRight} aria-hidden="true">
          <img src={home.contact.spiral} alt="" width="800" height="800" />
        </div>
        <header className={styles.header}>
          <img src={leftHand} alt="" />
          <Typography as="h1" variant="h1" weight="bold">Services</Typography>
          <img src={rightHand} alt="" />
        </header>
        <Card className={styles.categories}>
          <div className={styles.smileys} aria-hidden="true">
            <img src={smileys} width="800" height="800" alt="" />
          </div>
          <ul aria-label="Service categories">
            {categories.map((name, index) => (
              <li key={name}>
                <img src={home.services.images[index]} width="800" height="800" alt="" />
                <span>{name}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card className={styles.details}>
          {descriptions.map(([name, description]) => (
            <Card as="section" key={name} variant="transparent" className={styles.service}>
              <Typography as="h2" variant="body-default" className={styles.serviceTitle}>{name}</Typography>
              <Typography as="p" variant="body-default">{description}</Typography>
            </Card>
          ))}
        </Card>
      </div>
      <div className={styles.related}>
        <SocialProfilesCard />
        <ContactCTA showSpiral={false} decoration={<img className={styles.eyes} src={eyes} alt="" />} className={styles.contact} />
        <CredentialsCard />
      </div>
      <IconButton type="button" variant="ghost" size="sm"
        icon={paused ? Play : Pause} className={styles.motionToggle}
        aria-label={paused ? 'Resume decorative animations' : 'Pause decorative animations'}
        onClick={() => setPaused(previous => !previous)} />
    </div>
  )
}




