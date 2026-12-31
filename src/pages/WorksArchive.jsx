import { Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { artworkUrl, folders } from '../data/worksArchive'
import { projects, sketches } from '../data/works'
import mascot from '../assets/home/mascot.png'
import RevealImage from '../components/ui/RevealImage'
import styles from './WorksArchive.module.css'

const projectFolder = { id: 'projects', title: 'Showcase', items: projects }
const sketchFolder = { id: 'sketches', title: 'Sketches', items: sketches }

const folderKeywords = {
  projects: 'portfolio projects',
  sketches: 'sketch drawing illustration',
  '2023-2024': 'other posters poster design typography illustration mural',
  affinnity: 'affinity social media branding campaign illustration mascot',
  'art-tests': 'advertising ads product animation infographic banner',
  gigil: 'advertising ads campaign social media poster billboard storyboard',
  mlbb: 'esports gaming poster social media',
  nadcore: 'advertising ads product social media',
  'new-aura': 'advertising ads skincare product listing social media',
  'shirt-designs': 'apparel shirt mockup merchandise',
  'simply-herbal': 'advertising ads product social media',
  'the-golden-hour': 'branding identity menu restaurant publication',
  'vaultera-labs': 'branding brand identity brochure logo stationery apparel',
  vistory: 'branding identity portfolio logo mockup',
  'vitality-cycles': 'advertising ads product listing supplements carousel',
  'youtube-thumbnails': 'youtube thumbnail social media',
}

function searchTerms(value) {
  return value.toLowerCase().match(/[a-z0-9]+/g) ?? []
}

const searchableFolders = [projectFolder, ...folders, sketchFolder].map(folder => {
  const itemNames = folder.items?.flatMap(item => [item.title, ...(item.categories ?? [])])
    ?? folder.groups.flatMap(group => [group.title, ...group.artworks.map(artwork => artwork.label)])
  return {
    folder,
    terms: searchTerms([folder.title, folder.id, folderKeywords[folder.id], ...itemNames].join(' ')),
  }
})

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
          <RevealImage key={src} data-position={index} src={src} alt=""
            loading={first ? 'eager' : 'lazy'} decoding="async" />
        ))}
      </span>
      <span className={styles.front} aria-hidden="true" />
      <span className={styles.caption}>
        <span className={styles.captionTitle}>
          {folder.id === 'projects' && <Star aria-hidden="true" size={16} className={styles.featuredStar} />}
          {folder.title}
        </span>
        <strong aria-label={count + ' artworks'}>{String(count).padStart(2, '0')}</strong>
      </span>
    </Link>
  )
}

export default function WorksArchive({ query, sort }) {
  const terms = searchTerms(query).map(term => term.length > 3 ? term.replace(/(?:ches|shes|[^s]s)$/, ending => ending.slice(0, ending.endsWith('hes') ? -2 : -1)) : term)
  const visibleFolders = searchableFolders
    .filter(entry => terms.every(term => entry.terms.some(word => word.startsWith(term))))
    .map(entry => entry.folder)
  if (sort !== 'featured') {
    const direction = sort === 'desc' ? -1 : 1
    visibleFolders.sort((a, b) => direction * a.title.localeCompare(b.title, undefined, { numeric: true }))
  }


  return (
    <section className={styles.archive} aria-label="Artwork folders">
      <p className="sr-only" role="status">
        {visibleFolders.length ? `${visibleFolders.length} folders found` : 'No folders match your search.'}
      </p>
      {visibleFolders.length ? (
        <div className={styles.folders} key={visibleFolders.map(folder => folder.id).join(':')}>
          {visibleFolders.map((folder, index) => <Folder key={folder.id} folder={folder} first={index === 0} />)}
        </div>
      ) : (
        <div className={styles.empty}>
          <span className={styles.sadMascot} aria-hidden="true"><img src={mascot} alt="" /></span>
          <p>No folders match your search.</p>
        </div>
      )}
    </section>
  )
}
