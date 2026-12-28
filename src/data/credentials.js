import photoshop from '../assets/credentials/photoshop.png'
import illustrator from '../assets/credentials/illustrator.png'
import indesign from '../assets/credentials/indesign.png'
import capcut from '../assets/credentials/capcut.png'
import canva from '../assets/credentials/canva.png'
import workspace from '../assets/credentials/workspace.png'
import microsoft from '../assets/credentials/microsoft.png'
import ai from '../assets/credentials/ai.png'
import viber from '../assets/credentials/viber.png'
import { about } from './about'
import { home } from './home'

export const credentials = {
  name: about.name,
  handle: '@ctrl.obsc',
  portrait: about.portrait,
  social: [...home.profiles.links, { platform: 'Viber', iconSrc: viber }],
  biography: [
    'A multimedia arts professional offering graphic design and creative services, with over six years of experience creating visual solutions for various platforms and creative needs.',
    'Specializing in branding, digital illustration, layout design, photo editing, and social media content, with a focus on delivering affordable, high-quality work through creativity, versatility, and strong work ethics.',
  ],
  experience: [
    { dates: 'Jan 2020 – Present', role: 'Creative Artist', company: 'MLBB Community Heroes PH', description: 'Contributed creative direction and assist for events, resulting in a significant increase in engagements in game recognition. Collaborates with team of designers and copywriters to create online advertising campaigns for in-game or external events.' },
    { dates: 'Aug 2022 – Feb 2024', role: 'Creative Executive', company: 'Angkas', description: 'Developed creative/witty concepts and designs for a variety of projects, including websites, print collateral, and digital marketing campaigns. Developed a range of marketing materials, including brochures, flyers, and product mock-ups, resulting in improved customer engagement.' },
    { dates: 'Nov 2024 – Jun 2025', role: 'Art Intern', company: 'Racing R Corporation', description: 'Contributed as a multimedia intern, producing compelling visual content and supporting digital marketing initiatives for the brand’s e-commerce platforms. Involved in creating designs, assisting in campaign executions, and maintaining consistent brand aesthetics across various digital channels.' },
    { dates: '2025', role: 'Art Intern', company: 'GIGIL', description: 'Contributed as a multimedia intern, developing creative concepts and visual ideas for client campaigns and advertisements, with a focus on unconventional and attention-grabbing approaches.' },
  ],
  education: [
    { dates: '2021 – 2025', institution: 'Asia Pacific College', detail: 'Bachelor of Multimedia Arts, Specialized in Graphic Design. Summa Cum Laude' },
    { dates: '2021 – 2020', institution: 'Muntinlupa Science High School', detail: 'Honor’s List, Senior High School' },
  ],
  skills: [
    { name: 'Adobe Photoshop', icon: photoshop },
    { name: 'Adobe Illustrator', icon: illustrator },
    { name: 'Adobe InDesign', icon: indesign },
    { name: 'CapCut', icon: capcut },
    { name: 'Canva', icon: canva },
    { name: 'Google Workspace', icon: workspace },
    { name: 'Microsoft 365', icon: microsoft },
    { name: 'AI (Flexible)', icon: ai },
  ],
}
