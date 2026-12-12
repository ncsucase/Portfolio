import { NavLink, useLocation } from 'react-router-dom'
import Logo from '../assets/logo.svg?react'
import Icon from './Icon'
import './Header.css'

export default function Header() {
  const location = useLocation()
  const isStory = location.pathname.startsWith('/stories/')

  return (
    <header className="site-header">
      <div className="header-inner page-container">
        <NavLink to="/" className="site-logo">
          <Logo aria-hidden="true" className="site-logo-mark" />
          <span className="site-logo-name">Mikey Cestari</span>
        </NavLink>
        <nav className="site-nav" aria-label="Main navigation">
          <NavLink
            to="/"
            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
          >
            Home
          </NavLink>
          <NavLink
            to="/perspectives"
            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
          >
            Perspectives
          </NavLink>
          <NavLink
            to="/work"
            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
          >
            Work
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
