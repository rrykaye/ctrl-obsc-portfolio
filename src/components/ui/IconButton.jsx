import Button from './Button.jsx'

export default function IconButton({ icon, 'aria-label': label, shape = 'circle', ...props }) {
  if (!label?.trim()) throw new Error('IconButton requires an aria-label')
  return (
    <Button {...props} aria-label={label} shape={shape} iconOnly leftIcon={icon} />
  )
}
