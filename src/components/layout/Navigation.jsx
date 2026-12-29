import { NavLink, useHref, useLinkClickHandler } from 'react-router-dom'
import { navigation } from '../../data/navigation'
import { Button } from '../ui'

export function Navigation({ label, onSelect, className = '' }) {
  return (
    <nav aria-label={label} className={'flex items-center ' + className}>
      {navigation.map(({ label, path }) => (
        <NavLink key={path} to={path} end={path === '/'} onClick={onSelect}
          className="inline-flex min-h-target items-center hover:text-action-focus aria-[current=page]:text-action-focus aria-[current=page]:font-semibold">
          {label}
        </NavLink>
      ))}
    </nav>
  )
}

function NavigationButton({ path, onSelect, children, ...props }) {
  const href = useHref(path)
  const navigate = useLinkClickHandler(path)
  return (
    <Button href={href} {...props} onClick={event => {
      onSelect?.(event)
      if (!event.defaultPrevented) navigate(event)
    }}>
      {children}
    </Button>
  )
}

export function ProjectLink({ onSelect }) {
  return <NavigationButton path="/start-a-project" shape="circle" onSelect={onSelect}>Start a Commission</NavigationButton>
}



