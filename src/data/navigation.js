export const contact = { label: 'Contacts', path: '/contact' }

export const navigation = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Works', path: '/works' },
  contact,
]

export const pages = [
  ...navigation,
  { label: 'Credentials', path: '/credentials' },
  { label: 'Services', path: '/services' },
]
