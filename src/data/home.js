import experience from '../assets/home/experience.png'
import symbol from '../assets/home/symbol.png'
import instagram from '../assets/home/instagram.png'
import linkedin from '../assets/home/linkedin.png'
import splash from '../assets/home/splash.png'
import knot from '../assets/home/knot.png'
import yarn from '../assets/home/yarn.png'
import disc from '../assets/home/disc.png'
import butterfly from '../assets/home/butterfly.png'
import projects from '../assets/home/projects.png'
import portrait from '../assets/home/portrait.png'
import credentials from '../assets/home/credentials.png'
import drip from '../assets/home/drip.png'
import spiral from '../assets/home/spiral.png'
import mascot from '../assets/home/mascot.png'
import { contact } from './navigation'

export const home = {
  symbol,
  mascot,
  profile: {
    role: 'A graphic designer',
    name: 'Carlo Bascuña.',
    description: 'A Filipino Graphic Designer and Art Enthusiast.',
    portrait,
    to: '/about',
  },
  credentials: { eyebrow: 'More about me', title: 'Credentials', image: credentials, to: '/credentials' },
  projects: { eyebrow: 'Showcase', title: 'Projects', image: projects, to: '/works' },
  services: {
    eyebrow: 'Specialization', title: 'Services Offering', to: '/services',
    images: [yarn, splash, butterfly, disc, knot],
  },
  profiles: {
    eyebrow: 'Stay with me', title: 'Profiles',
    links: [
      { platform: 'Instagram', iconSrc: instagram, href: 'https://www.instagram.com/ctrl.obsc/' },
      { platform: 'LinkedIn', iconSrc: linkedin, href: 'https://www.linkedin.com/in/carlo-bascu%C3%B1a-272826220/' },
    ],
  },
  experience: { eyebrow: 'Years', title: 'Experience', years: '06', image: experience, to: '/credentials' },
  contact: { drip, spiral, to: contact.path },
}
