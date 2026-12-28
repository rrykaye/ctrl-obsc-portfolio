import { HashRouter, Link, Route, Routes } from 'react-router-dom'
import About from './pages/About'
import { lazy, Suspense } from 'react'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Services from './pages/Services'
import Works from './pages/Works'
import WorkDetail from './pages/WorkDetail'
import Credentials from './pages/Credentials'
import MainLayout from './components/layout/MainLayout'
import { Typography } from './components/ui'
import { pages } from './data/navigation'

const PosterInquiry = lazy(() => import('./pages/PosterInquiry'))

const implemented = { '/': <Home />, '/about': <About />, '/credentials': <Credentials />, '/services': <Services />, '/works': <Works />, '/contact': <Contact /> }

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
      <Routes>
        <Route element={<MainLayout />}>
          {pages.map(({ path }) => (
            <Route key={path} path={path} element={implemented[path]} />
          ))}
          <Route path="/start-a-project" element={
            <Suspense fallback={<p role="status">Loading project inquiry…</p>}>
              <PosterInquiry />
            </Suspense>
          } />
          <Route path="/works/:slug" element={<WorkDetail />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}





