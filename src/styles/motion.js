// Convert the shared CSS values to Motion's seconds and easing formats.
export function motionPresets(reduced) {
  const root = getComputedStyle(document.documentElement)
  const token = name => root.getPropertyValue('--' + name).trim()
  const seconds = name => {
    if (reduced) return 0
    // Production CSS may normalize milliseconds to seconds.
    const value = token('motion-' + name)
    return parseFloat(value) / (value.endsWith('ms') ? 1000 : 1)
  }
  const distance = reduced ? 0 : parseFloat(token('motion-enter'))
  const entrance = token('ease-entrance').split('(')[1].slice(0, -1).split(',').map(Number)
  const visible = { opacity: 1, y: 0 }
  const hidden = { opacity: reduced ? 1 : 0, y: distance }

  return {
    fadeIn: {
      hidden: { opacity: hidden.opacity },
      visible: { opacity: 1, transition: { duration: seconds('normal'), ease: token('ease-standard') } },
    },
    fadeUp: {
      hidden,
      visible: { ...visible, transition: { duration: seconds('moderate'), ease: entrance } },
    },
    page: {
      hidden: { opacity: hidden.opacity },
      visible: { ...visible, transition: { duration: seconds('slow'), ease: entrance } },
      exit: { opacity: hidden.opacity, transition: { duration: seconds('normal'), ease: token('ease-exit') } },
    },
    stagger: {
      hidden: {},
      visible: { transition: { staggerChildren: seconds('fast') } },
    },
    reveal: {
      hidden,
      visible: { ...visible, transition: { duration: seconds('reveal'), ease: entrance } },
    },
  }
}
