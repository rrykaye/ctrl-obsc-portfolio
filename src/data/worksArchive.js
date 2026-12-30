import folders from './worksArchive.json'
import groupings from './worksArchiveGroups.json'

const images = import.meta.glob('../assets/works/archive/**/*.webp', { eager: true, query: '?url', import: 'default' })

export const artworkUrl = path => images['../assets/works/archive/' + path]
export { folders }

export function folderSections(folder) {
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
