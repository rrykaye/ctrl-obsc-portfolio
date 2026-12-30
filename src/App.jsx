import { HashRouter, Link, matchPath, Route, Routes, useLocation } from 'react-router-dom'
import About from './pages/About'
import { lazy, Suspense, useEffect } from 'react'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Services from './pages/Services'
import Works, { WorksGallery } from './pages/Works'
import WorkDetail from './pages/WorkDetail'
import WorkFolderDetail from './pages/WorkFolderDetail'
import Credentials from './pages/Credentials'
import MainLayout from './components/layout/MainLayout'
import { Typography } from './components/ui'
import { pages } from './data/navigation'
import { projects } from './data/works'
import folders from './data/worksArchive.json'
import mascot from './assets/home/mascot.png'

const PosterInquiry = lazy(() => import('./pages/PosterInquiry'))

const implemented = { '/': <Home />, '/about': <About />, '/credentials': <Credentials />, '/services': <Services />, '/works': <Works />, '/contact': <Contact /> }

function PageTitle() {
  const { pathname } = useLocation()

  useEffect(() => {
    const page = pages.find(({ path }) => matchPath(path, pathname))
    const work = matchPath('/works/:slug', pathname)
    const project = work && projects.find(({ slug, detail }) => detail && slug === work.params.slug)
    const archive = matchPath('/works/folders/:folderId', pathname)
    const folder = archive && folders.find(({ id }) => id === archive.params.folderId)
    const galleryTitle = archive?.params.folderId === 'projects' ? 'Highlights'
      : archive?.params.folderId === 'sketches' ? 'Sketches' : undefined
    const title = page?.label ?? project?.title ?? folder?.title ?? galleryTitle ?? (
      matchPath('/start-a-project', pathname) ? 'Inquire' : 'Page not found'
    )

    document.title = `ctrl.obsc | ${title}`
  }, [pathname])

  return null
}

function InquiryLoading() {
  return (
    <div role="status" className="grid min-h-[45svh] place-items-center">
      <span className="sr-only">Loading project inquiry…</span>
      <img src={mascot} alt="" width="96" height="96"
        className="size-24 object-contain motion-safe:animate-[illustration-pulse_1.8s_ease-in-out_infinite]" />
    </div>
  )
}

function NotFound() {
  return (
    <section className="grid gap-content-gap">
      <Typography as="h1" variant="h2" weight="bold">Page not found</Typography>
      <Link to="/" className="inline-flex min-h-target w-fit items-center underline">Back to Home</Link>
    </section>
  )
}

export default function App() {
  return (
    <HashRouter>
      <PageTitle />
      <Routes>
        <Route element={<MainLayout />}>
          {pages.map(({ path }) => (
            <Route key={path} path={path} element={implemented[path]} />
          ))}
          <Route path="/start-a-project" element={
            <Suspense fallback={<InquiryLoading />}>
              <PosterInquiry />
            </Suspense>
          } />
          <Route path="/works/folders/projects" element={<WorksGallery collection="projects" />} />
          <Route path="/works/folders/sketches" element={<WorksGallery collection="sketches" />} />
          <Route path="/works/folders/:folderId" element={<WorkFolderDetail />} />
          <Route path="/works/:slug" element={<WorkDetail />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}





