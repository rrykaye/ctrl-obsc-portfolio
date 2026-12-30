import folders from './worksArchive.json'
import groupings from './worksArchiveGroups.json'

const images = import.meta.glob('../assets/works/archive/**/*.webp', { eager: true, query: '?url', import: 'default' })

export const artworkUrl = path => images['../assets/works/archive/' + path]
export { folders }

const vaulteraSections = [
  ['Trifold brochure', /^vl-trifold-brochure\//],
  ['Lanyards', /^vl-lanyard\//],
  ['Hoodies', /^vl-hoodie\//],
  ['Tote bags', /^vl-tote-bag\//],
  ['Shirts and polos', /^vl-polo-and-shirt\/vl-(?:polo|shirt)/],
  ['Stationery', /^vl-business-card\//, /^vl-letterhead-envelope\//, /^vl-notebook\/(?:0001|dns-notebook-01)\.webp$/],
  ['Button pins', /^vl-button-pin\//],
  ['Logos and wordmarks', /^vl-logo\//, /^vl-polo-and-shirt\/text-logo/],
  ['Characters', /^vl-notebook\/(?:000[2-5]|02|03)\.webp$/, /^vl-polo-and-shirt\/mecha\.webp$/],
]

export function folderSections(folder) {
  if (folder.id === 'vaultera-labs') {
    const remaining = folder.groups.flatMap(group => group.artworks)
    const sections = vaulteraSections.map(([title, ...patterns]) => ({
      title,
      artworks: remaining.filter(artwork => patterns.some(pattern => pattern.test(artwork.path.slice(folder.id.length + 1)))),
    }))
    const matched = new Set(sections.flatMap(section => section.artworks.map(artwork => artwork.path)))
    const unmatched = remaining.filter(artwork => !matched.has(artwork.path))
    if (unmatched.length) sections.push({ title: 'Other applications', artworks: unmatched })
    return sections.filter(section => section.artworks.length)
  }

  const loose = folder.groups.find(group => !group.title)?.artworks ?? []
  const byPath = new Map(loose.map(artwork => [artwork.path, artwork]))
  const curated = (groupings[folder.id] ?? []).map(({ title, paths }) => ({
    title,
    artworks: paths.map(path => {
      const artwork = byPath.get(path)
      byPath.delete(path)
      return artwork
    }).filter(Boolean),
  })).filter(group => group.artworks.length)
  return [
    ...folder.groups.filter(group => group.title),
    ...curated,
    ...Array.from(byPath.values(), artwork => ({ title: artwork.label, artworks: [artwork] })),
  ]
}
