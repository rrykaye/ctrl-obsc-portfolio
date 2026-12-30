import { Link } from 'react-router-dom'
import { artworkUrl, folders } from '../data/worksArchive'
import { projects, sketches } from '../data/works'
import styles from './WorksArchive.module.css'

const projectFolder = { id: 'projects', title: 'Highlights', items: projects }
const sketchFolder = { id: 'sketches', title: 'Sketches', items: sketches }

function Folder({ folder, first }) {
  const count = folder.items?.length ?? folder.groups.reduce((total, group) => total + group.artworks.length, 0)
  const teasers = folder.items
    ? folder.items.slice(0, 3).map(item => item.thumbnail)
    : folder.teasers.map(artworkUrl)
  return (
    <Link className={styles.folder} to={`/works/folders/${folder.id}`}>
      <span className={styles.back} aria-hidden="true" />
      <span className={styles.teasers} aria-hidden="true">
        {teasers.map((src, index) => (
          <img key={src} data-position={index} src={src} alt=""
            loading={first ? 'eager' : 'lazy'} decoding="async" />
        ))}
      </span>
      <span className={styles.front} aria-hidden="true" />
      <span className={styles.caption}>
        <span>{folder.title}</span>
        <strong aria-label={count + ' artworks'}>{String(count).padStart(2, '0')}</strong>
      </span>
    </Link>
  )
}

export default function WorksArchive() {
  return (
    <section className={styles.archive} aria-label="Artwork folders">
      <div className={styles.folders}>
        {[projectFolder, ...folders, sketchFolder].map((folder, index) => <Folder key={folder.id} folder={folder} first={index === 0} />)}
      </div>
    </section>
  )
}
