import { Typography } from '../ui'
import BrandLink from './BrandLink'
import Container from './Container'
import { Navigation } from './Navigation'

export default function Footer() {
  return (
    <footer className="bg-background text-[#fff]">
      <Container className="flex flex-col items-center gap-content-gap py-8">
        <BrandLink />
        <Navigation label="Footer" className="flex-wrap justify-center gap-x-5 md:gap-x-8" />
        <Typography variant="body-small" className="text-center">
          © {new Date().getFullYear()} Carlo Bascuña
        </Typography>
      </Container>
    </footer>
  )
}
