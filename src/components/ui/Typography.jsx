const variants = {
  display: 'text-display',
  h1: 'text-h1', h2: 'text-h2', h3: 'text-h3',
  h4: 'text-h4', h5: 'text-h5', h6: 'text-h6',
  'body-large': 'text-body-large',
  'body-default': 'text-body-default',
  'body-small': 'text-body-small',
  caption: 'text-caption',
}

const weights = {
  regular: 'font-regular', medium: 'font-medium',
  semibold: 'font-semibold', bold: 'font-bold',
}

const colors = {
  inherit: 'text-inherit', brand: 'text-brand-primary',
  accent: 'text-action-focus', disabled: 'text-action-muted',
}

export default function Typography({
  as: Element = 'p', variant = 'body-default', weight = 'regular',
  color = 'inherit', className = '', children, ...props
}) {
  return (
    <Element {...props} className={['font-sans', variants[variant], weights[weight], colors[color], className].join(' ')}>
      {children}
    </Element>
  )
}
