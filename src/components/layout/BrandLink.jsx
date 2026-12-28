import { Link } from 'react-router-dom'
import logo from '../../assets/brand/ctrl-obsc.png'

export default function BrandLink() {
  return (
    <Link to="/" className="inline-flex min-h-target w-fit items-center" aria-label="ctrl.obsc home">
      <img src={logo} alt="ctrl.obsc" width="799" height="260" className="h-auto w-24" />
    </Link>
  )
}
