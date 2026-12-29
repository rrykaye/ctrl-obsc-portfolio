import { useHref } from 'react-router-dom'
import RevealImage from '../components/ui/RevealImage'
import { Card, SocialLink } from '../components/ui'
import { credentials } from '../data/credentials'
import { home } from '../data/home'
import styles from './Credentials.module.css'

function ProfileSidebar() {
  const contact = useHref('/contact')
  return <Card as="section" className={styles.profile}>
    <RevealImage src={credentials.portrait} alt="Portrait of Carlo Bascuña" width="533" height="800" fetchPriority="high" />
    <h1>{credentials.name}</h1>
    <p className={styles.muted}>{credentials.handle}</p>
    <div className={styles.social}>{credentials.social.map(link => <SocialLink key={link.platform} {...link} />)}</div>
    <a className={styles.message} href={contact}>Message Me</a>
  </Card>
}

function SkillsCard() {
  return <Card as="section" className={styles.skills}>
    <h2>Skills</h2>
    <ul>
      {credentials.skills.map(({ name, icon }) => (
        <li key={name}>
          <img src={icon} alt="" width="800" height="800" loading="lazy" />
          <span>{name}</span>
        </li>
      ))}
    </ul>
  </Card>
}

function Highlight({ text }) {
  return text.split(/(six years|Summa Cum Laude)/).map((part, index) =>
    index % 2 ? <strong key={part} className={styles.highlight}>{part}</strong> : part
  )
}

function BiographyCard() {
  return <Card as="section" className={styles.copy}>
    <h2>About Me</h2>
    {credentials.biography.map(text => <p className={styles.entry} key={text}><Highlight text={text} /></p>)}
  </Card>
}

function ExperienceTimeline() {
  return <Card as="section" className={styles.copy}>
    <h2>Experience</h2>
    <ol>{credentials.experience.map(job => <li className={styles.entry} key={job.company}>
      <p className={styles.muted}>{job.dates} · {job.role} · <strong data-company={job.company}>{job.company}</strong></p>
      <p>{job.description}</p>
    </li>)}</ol>
  </Card>
}

function EducationCard() {
  return <Card as="section" className={styles.copy}>
    <h2>Education</h2>
    <ol>{credentials.education.map(school => <li className={styles.entry} key={school.institution}>
      <p className={styles.muted}>{school.dates} · {school.institution}</p>
      <p><Highlight text={school.detail} /></p>
    </li>)}</ol>
  </Card>
}

export default function Credentials() {
  return <div className={styles.layout}>
    <img className={`illustration-pulse ${styles.spiral}`} data-theme-ink src={home.contact.spiral} alt="" loading="lazy" />
    <img className={`illustration-pulse ${styles.spiral} ${styles.spiralRight}`} data-theme-ink src={home.contact.spiral} alt="" loading="lazy" />
    <div className={styles.sidebar}><ProfileSidebar /><SkillsCard /></div>
    <div className={styles.main}><BiographyCard /><ExperienceTimeline /><EducationCard /></div>
  </div>
}

