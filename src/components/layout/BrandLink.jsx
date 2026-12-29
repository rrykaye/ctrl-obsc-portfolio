import { Link } from 'react-router-dom'
import logo from '../../assets/brand/ctrl-obsc.png'

import lightLogo from '../../../server/assets/ctrl-obsc-light-email.png'

export default function BrandLink() {
  return (
    <Link to="/" className="inline-flex min-h-target w-fit items-center" aria-label="ctrl.obsc home">
      <img src={logo} alt="ctrl.obsc" width="799" height="260" className="brand-dark h-auto w-24" />
      <img src={lightLogo} alt="" width="799" height="260" className="brand-light h-auto w-24" />
    </Link>
  )
}
