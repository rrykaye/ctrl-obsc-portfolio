import hint from '../assets/works/details/instagram-hint.png'
import RevealImage from '../components/ui/RevealImage'
import { Link, useParams } from 'react-router-dom'
import { Badge, Button, Typography } from '../components/ui'
import { home } from '../data/home'
import { projects } from '../data/works'
import styles from './Works.module.css'

const instagram = home.profiles.links.find(link => link.platform === 'Instagram')

function Artwork({ project }) {
  const { detail, title, thumbnail } = project
  return (
    <div className={styles.collage} data-layout={detail.layout}>
      {detail.crops.map(([width, left, top], index) => {
        const alternate = index > 0 && detail.alternate
        return (
          <div key={index}>
            <RevealImage
              src={alternate || detail.artwork || thumbnail}
              alt={index === 0 ? project.alt ?? title : alternate && index === 1 ? `Detail of ${title}` : ''}
              style={{ width: `${width}%`, left: `${left}%`, top: `${top}%` }}
            />
          </div>
        )
      })}
    </div>
  )
}

export default function WorkDetail() {
  const { slug } = useParams()
  const project = projects.find(item => item.slug === slug && item.detail)
  const back = <Link className={styles.back} to="/works">Back to Works</Link>

  if (!project) {
    return (
      <section className="grid gap-content-gap">
        <Typography as="h1" variant="h2" weight="bold">Project not found</Typography>
        {back}
      </section>
    )
  }

  const { title, categories, detail } = project
  return (
    <article className={styles.works}>
      <div className={styles.detail}>
        <div className={styles.copy}>
          <div className="flex flex-wrap gap-2">
            {(detail.categories ?? categories).map(category => (
              <Badge key={category} data-category={category}>{category}</Badge>
            ))}
          </div>
          <Typography as="h1" variant="h1" weight="bold">{title}</Typography>
          <p>{detail.overview}</p>
          <p>{detail.statement}</p>
          <div>
            <Button href={instagram.href} variant="secondary" target="_blank" rel="noopener noreferrer"
              aria-label="View more works on Instagram (opens in a new tab)">View more</Button>
            <div className="mt-2 flex items-center gap-1">
              <img src={hint} width="22" height="25" alt="" />
              <Typography variant="caption" className="max-w-28 opacity-75">View more works on Instagram</Typography>
            </div>
          </div>
        </div>
        <Artwork project={project} />
      </div>
      {back}
    </article>
  )
}


