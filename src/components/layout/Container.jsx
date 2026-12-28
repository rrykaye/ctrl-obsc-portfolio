export default function Container({ as: Element = 'div', className = '', ...props }) {
  return <Element {...props} className={'page-container ' + className} />
}
