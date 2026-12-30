import { useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Badge, Button, Typography } from '../components/ui'
import hint from '../assets/works/details/instagram-hint.png'
import { home } from '../data/home'
import RevealImage from '../components/ui/RevealImage'
import { artworkUrl, folders, folderSections } from '../data/worksArchive'
import works from './Works.module.css'
import styles from './WorkFolderDetail.module.css'

// Focal points for the two close-ups in the Other Posters collection.
const posterFocus = {
  '0001': ['45% 12%', '62% 81%'],
  '0002': ['28% 15%', '67% 81%'],
  '0003': ['24% 19%', '74% 67%'],
  '0005': ['70% 30%', '36% 72%'],
  '0007': ['28% 45%', '66% 78%'],
  '0008': ['31% 32%', '79% 83%'],
  '04-typography-postera3-3': ['68% 19%', '28% 78%'],
  '2023-11-30-mural': ['17% 39%', '80% 68%'],
  'dawg-shirt-design-03-cmyk-jpeg-copy': ['49% 25%', '62% 84%'],
  'pink-venom': ['40% 22%', '72% 76%'],
  'songposter-bascun-a-carlo': ['24% 28%', '75% 71%'],
}

function ArtworkPanels({ artworks, first, onView, posterLayout, wideArtwork }) {
  const standalone = artworks.length === 1
  const previews = standalone && posterLayout ? Array(3).fill(artworks[0]) : artworks

  return (
    <div className={styles.panels}>
      <div className={posterLayout ? works.collage : styles.squareGrid}>
          {previews.map((artwork, index) => {
            const preview = posterLayout && standalone && index > 0
            const slug = artwork.path.split('/').at(-1).replace('.webp', '')
            const focus = posterLayout && preview ? posterFocus[slug]?.[index - 1] : undefined
            const label = preview ? `View detail ${index} of ${artwork.label}` : `View artwork: ${artwork.label}`
            return (
              <div key={preview ? index : artwork.path} data-wide={artwork.path === wideArtwork || undefined}
                style={artwork.path === wideArtwork ? { aspectRatio: artwork.width + ' / ' + artwork.height } : undefined}>
                <button type="button" aria-label={label} aria-haspopup="dialog"
                  className={styles.artwork} data-detail={preview ? index : undefined}
                  onClick={event => onView(event, artwork)}>
                  <RevealImage src={artworkUrl(artwork.path)} alt="" width={artwork.width} height={artwork.height}
                    style={focus ? { '--poster-focus': focus } : undefined}
                    decoding="async" loading={first && index < 3 ? 'eager' : 'lazy'} />
                </button>
              </div>
            )
          })}
      </div>
    </div>
  )
}

const instagram = home.profiles.links.find(link => link.platform === 'Instagram')

function FolderSectionCopy({ title, id, path, folder, posterLayout }) {
  const category = posterLayout && !path.includes('mural') && !path.includes('shirt')
    ? 'Poster Design'
    : folder.title

  return (
    <div className={works.copy + ' ' + styles.posterCopy}>
      <div><Badge data-category={category}>{category}</Badge></div>
      <Typography as="h2" variant="h1" weight="bold" id={id}>{title}</Typography>
      {posterLayout && <>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      </>}
      <div>
        <Button href={instagram.href} variant="secondary" target="_blank" rel="noopener noreferrer"
          aria-label="View more works on Instagram (opens in a new tab)">View more</Button>
        <div className="mt-2 flex items-center gap-1">
          <img src={hint} width="22" height="25" alt="" />
          <Typography variant="caption" className="max-w-28 opacity-75">View more works on Instagram</Typography>
        </div>
      </div>
    </div>
  )
}

const featuredFolders = {
  affinnity: {
    title: 'Affinity',
    categories: ['Social Media'],
    featured: ['affinnity/jan8-introduction-ilo.webp', 'affinnity/jan26-initiative.webp'],
    last: artwork => artwork.path.startsWith('affinnity/ilo-'),
    description: [
      'A series of social media graphics about circular economy and recycling, featuring Ilo and illustrated environmental themes.',
      'The collection includes campaign teasers, character variations, and graphics that introduce individual topics.',
    ],
  },
  'art-tests': {
    title: 'Art Tests',
    categories: ['Advertising', 'Animation Concept'],
    featured: ['art-tests/05-animation.webp'],
    last: artwork => artwork.path === 'art-tests/02-banner.webp',
    wideArtwork: 'art-tests/02-banner.webp',
    hiddenArtworks: ['art-tests/01-producthero.webp'],
    description: [
      'A collection of design tests exploring how products can be presented through lighting, composition, and typography.',
      'The featured artwork shows frames from an animation concept. The gallery below includes social ads, an infographic, and a banner.',
    ],
  },
  gigil: {
    title: 'GIGIL',
    categories: ['Advertising', 'Social Media'],
    featured: ['gigil/move-it/16x9-move-it-social-card.webp'],
    last: artwork => artwork.path.startsWith('gigil/grab-iwas-coding/'),
    description: [
      'A collection of advertising and social media work from my art internship at GIGIL, featuring a MOVE IT campaign social card.',
      'The gallery includes key visuals, campaign variations, and the Grab Iwas Coding storyboards, presented in sequence at the end.',
    ],
  },
  mlbb: {
    title: 'MLBB',
    categories: ['Social Media'],
    featured: ['mlbb/june28-fyang.webp', 'mlbb/jan11-m4-congratulatory.webp'],
    description: [
      'A collection of Mobile Legends: Bang Bang social graphics, led by the Fyang artwork and the Laban, Pilipinas! M4 World Championship graphic.',
      'The gallery below includes champion announcements, character artwork, and other promotional graphics.',
    ],
  },
  'new-aura': {
    title: 'New Aura',
    categories: ['Advertising', 'Product Listings'],
    featured: ['new-aura/008.webp', 'new-aura/hero-image-fam-1.webp'],
    last: artwork => artwork.path === 'new-aura/000.webp',
    leadGallery: [
      'new-aura/011.webp',
      'new-aura/hero-image-fam-10.webp',
      'new-aura/hero-image-fam-8.webp',
      'new-aura/hero-image-fam-9.webp',
      'new-aura/static-365-01h1.webp',
      'new-aura/hero-image-fam-6.webp',
    ],
    description: [
      'Product-led graphics for New Aura, with a skincare product shot and a promotional layout in the featured row.',
      'The gallery brings together product listing images, hero compositions, and ad variations.',
    ],
  },
  'simply-herbal': {
    title: 'Simply Herbal',
    categories: ['Advertising', 'Social Media'],
    featured: ['simply-herbal/01-final.webp', 'simply-herbal/02-final.webp'],
    description: [
      'Social media ad designs for Simply Herbal, with two final creatives featured above the remaining campaign artwork.',
    ],
  },
  'vitality-cycles': {
    title: 'Vitality Cycles',
    categories: ['Advertising', 'Product Listings'],
    featured: [
      'vitality-cycles/task-01-hydro-a-content/this-is-what-finishes-the-clean.webp',
      'vitality-cycles/task-06-candida-ads/1.webp',
    ],
    hiddenArtworks: [
      'vitality-cycles/ad-01/ibs09-v2.webp',
      'vitality-cycles/ad-02/vcr01-v2.webp',
      'vitality-cycles/ad-02/vcr01-v4.webp',
      'vitality-cycles/ad-02/vcr01-v5.webp',
      'vitality-cycles/ad-02/vcr06-v3.webp',
      'vitality-cycles/ad-02/vcr08-v2.webp',
      'vitality-cycles/ad-02/vcr08-v3.webp',
      'vitality-cycles/extra-strength-carousel/vce01-v2.webp',
      'vitality-cycles/extra-strength-carousel/vce01-v3.webp',
      'vitality-cycles/extra-strength-carousel/vce06-v2.webp',
      'vitality-cycles/extra-strength-carousel/vce08-v2.webp',
      'vitality-cycles/extra-strength-carousel/vce08-v3.webp',
      'vitality-cycles/task-01-hydro-a-content/clean-from-the-inside.webp',
      'vitality-cycles/task-01-hydro-a-content/clear-inside-clear-outside.webp',
      'vitality-cycles/task-01-hydro-a-content/the-enema-redefined.webp',
    ],
    description: [
      'Product-focused graphics for Vitality Cycles, featuring a Hydro product listing image and a supplement ad.',
      'The gallery includes product listing graphics, carousel designs, and promotional variations.',
    ],
  },
  'youtube-thumbnails': {
    title: 'YouTube Thumbnails',
    categories: ['Thumbnail Design', 'Social Media'],
    featured: [
      'youtube-thumbnails/ahon-17-prediction.webp',
      'youtube-thumbnails/m-zhayt-vs-baltz-thumbnail.webp',
    ],
    widePairs: true,
    description: [
      'YouTube thumbnail designs for battle rap coverage, featuring Ahon 17 predictions and M Zhayt vs. Baltz.',
    ],
  },
  'vaultera-labs': {
    title: 'Vaultera Labs',
    categories: ['Brand Identity', 'Publication'],
    featured: [
      'vaultera-labs/vl-hoodie/vl-mockup.webp',
      'vaultera-labs/vl-trifold-brochure/vl-trifold-mockup.webp',
    ],
    description: [
      'A visual identity shown across apparel, printed materials, stationery, and merchandise. The featured pair shows a hoodie and trifold brochure mockup.',
    ],
  },
  nadcore: {
    title: 'Nadcore',
    categories: ['Advertising', 'Social Media'],
    featured: ['nadcore/static-04-01h1.webp', 'nadcore/static-05-01h1.webp'],
    pairedGallery: true,
    description: [
      'A set of social ads for Nadcore, featuring the product packaging and variations in layout and messaging.',
    ],
  },
  'shirt-designs': {
    title: 'Shirt Designs',
    categories: ['Apparel Design', 'Mockups'],
    featured: [
      'shirt-designs/os-moss-green-01.webp',
      'shirt-designs/oversized-shirt-mockup-white.webp',
    ],
    description: [
      'Shirt graphics presented across colorways, flat mockups, and on-model views. The featured designs show the moss-green and white shirts.',
    ],
  },
  'the-golden-hour': {
    title: 'The Golden Hour',
    categories: ['Brand Identity', 'Publication'],
    featured: [
      'the-golden-hour/the-golden-hour-menu-2-mockup.webp',
      'the-golden-hour/logo-enhanced.webp',
    ],
    pairedGallery: true,
    description: [
      'The Golden Hour identity and menu design, featuring the logo and a menu mockup. The cream and pink menu versions are shown below.',
    ],
  },
}

function FeaturedFolder({ folder, onView }) {
  const config = featuredFolders[folder.id]
  const artworks = folderSections(folder).flatMap(group => group.artworks)
  const featured = config.featured.map(path => artworks.find(artwork => artwork.path === path)).filter(Boolean)
  const leadPaths = config.leadGallery ?? []
  const leadGallery = leadPaths.map(path => artworks.find(artwork => artwork.path === path)).filter(Boolean)
  const nonFeatured = artworks.filter(artwork =>
    !config.featured.includes(artwork.path) && !leadPaths.includes(artwork.path) && !config.hiddenArtworks?.includes(artwork.path)
  )
  const remaining = config.last
    ? [...nonFeatured.filter(artwork => !config.last(artwork)), ...nonFeatured.filter(config.last)]
    : nonFeatured

  return (
    <div className={styles.featuredFolder} data-paired-gallery={config.widePairs || config.pairedGallery || undefined}
      data-wide-pairs={config.widePairs || undefined}>
      <section className={works.detail + ' ' + styles.detailSection} data-poster="true">
        <div className={works.copy + ' ' + styles.featuredTitle}>
          <div className="flex flex-wrap gap-2">
            {config.categories.map(category => <Badge key={category} data-category={category}>{category}</Badge>)}
          </div>
          <Typography as="h1" variant="h1" weight="bold">{config.title}</Typography>
          {config.description?.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          <div>
            <Button href={instagram.href} variant="secondary" target="_blank" rel="noopener noreferrer"
              aria-label="View more works on Instagram (opens in a new tab)">View more</Button>
            <div className="mt-2 flex items-center gap-1">
              <img src={hint} width="22" height="25" alt="" />
              <Typography variant="caption" className="max-w-28 opacity-75">View more works on Instagram</Typography>
            </div>
          </div>
        </div>
        <ArtworkPanels artworks={featured} first onView={onView} />
      </section>
      <section aria-label={`More ${config.title} artworks`}>
        <ArtworkPanels artworks={[...leadGallery, ...remaining]} onView={onView} wideArtwork={config.wideArtwork} />
      </section>
    </div>
  )
}

function FolderArtwork({ folder }) {
  const posterLayout = folder.id === '2023-2024'
  const dialog = useRef(null)
  const trigger = useRef(null)
  const [selected, setSelected] = useState(null)
  const [zoomed, setZoomed] = useState(false)

  function viewArtwork(event, artwork) {
    trigger.current = event.currentTarget
    setSelected(artwork)
    setZoomed(false)
    dialog.current.showModal()
  }

  return (
    <article className={works.works}>
      {featuredFolders[folder.id] ? <FeaturedFolder folder={folder} onView={viewArtwork} /> : <>
      <h1 className="sr-only">{folder.title}{folder.subtitle && ` (${folder.subtitle})`}</h1>
      <div className={styles.sections} data-poster-layout={posterLayout}>
        {folderSections(folder).map(({ title, artworks }, index) => (
          <section key={artworks[0].path} className={works.detail + ' ' + styles.detailSection} data-poster={posterLayout} data-reverse={index % 2 === 1}
            aria-labelledby={`folder-section-${index}`}>
            <FolderSectionCopy title={title} path={artworks[0].path} folder={folder}
              id={`folder-section-${index}`} posterLayout={posterLayout} />
            <ArtworkPanels artworks={artworks} first={index === 0} onView={viewArtwork} posterLayout={posterLayout} />
          </section>
        ))}
      </div>
      </>}
      <dialog className={styles.viewer} ref={dialog} aria-labelledby="folder-artwork-title" onClose={() => {
        setSelected(null)
        trigger.current?.focus()
      }}>
        <header className={styles.viewerHeader}>
          <Typography as="h2" variant="h6" id="folder-artwork-title">{selected?.label ?? 'Artwork'}</Typography>
          <div className={styles.controls}>
            <Button size="sm" variant="outline" onClick={() => setZoomed(value => !value)}>
              {zoomed ? 'Fit image' : 'Zoom in'}
            </Button>
            <Button size="sm" variant="outline" onClick={() => dialog.current.close()}>Close</Button>
          </div>
        </header>
        {selected && <div className={styles.viewport} data-zoomed={zoomed} tabIndex={0}
          role="region" aria-label="Artwork view">
          <RevealImage src={artworkUrl(selected.path)} alt={selected.label}
            width={selected.width} height={selected.height} />
        </div>}
      </dialog>
    </article>
  )
}

export default function WorkFolderDetail() {
  const { folderId } = useParams()
  const folder = folders.find(item => item.id === folderId)

  return folder ? <FolderArtwork key={folder.id} folder={folder} /> : (
    <section className="grid gap-content-gap">
      <Typography as="h1" variant="h2" weight="bold">Artwork folder not found</Typography>
      <Link className={works.back} to="/works">Back to Works</Link>
    </section>
  )
}
