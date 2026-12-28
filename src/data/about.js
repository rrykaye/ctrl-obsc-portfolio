import { home } from './home'

export const about = {
  heading: 'Self Summary',
  name: home.profile.name.replace(/\.$/, ''),
  portrait: home.profile.portrait,
  biography: 'I am a graphic designer with a focus on branding, social media, publication, and poster design. I have a diverse range of experience having worked across various creative projects and industries.',
}

export const experience = [
  { dates: '2022 – 2024', role: 'Creative & Marketing Roles', organization: 'Angkas' },
  { dates: '2025', role: 'Art Intern', organization: 'GIGIL' },
]

export const education = {
  dates: '2021 – 2025',
  degree: 'Bachelor of Multimedia Arts, Digital Communication and Media/Multimedia',
  specialization: 'Specialized in Graphic Design',
  institution: 'Asia Pacific College',
}

