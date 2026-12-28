import { useLocation } from 'react-router-dom'
import BrandLink from './BrandLink'
import Container from './Container'
import MobileMenu from './MobileMenu'
import { ProjectLink, Navigation } from './Navigation'

export default function Navbar() {
  const location = useLocation()
  return (
    <header className="relative z-20 bg-background text-[#fff]">
      <Container className="relative grid grid-cols-[1fr_auto] grid-rows-[4rem] items-center md:h-20 lg:mt-8 md:grid-cols-[auto_1fr_auto] md:grid-rows-1 lg:grid-cols-[1fr_auto_1fr]">
        <BrandLink />
        <Navigation label="Main" className="hidden justify-center gap-5 md:flex lg:gap-8 lg:text-body-large" />
        <div className="hidden items-center justify-self-end md:flex"><ProjectLink /></div>
        <MobileMenu key={location.key} />
      </Container>
    </header>
  )
}
