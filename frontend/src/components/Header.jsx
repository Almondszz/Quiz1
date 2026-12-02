import { useState } from 'react'
import logo from '../assets/logo.png'
import Icon from './Icon'

function Header({ route }) {
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a aria-label="iOtel home" className="brand" href="#/" onClick={closeMenu}>
          <img alt="iOtel Luxury Kiosk Hotel" className="brand-logo" src={logo} />
        </a>
        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          type="button"
        >
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
        <nav aria-label="Main navigation" className={`main-nav ${menuOpen ? 'is-open' : ''}`}>
          <a aria-current={route === '/' ? 'page' : undefined} href="#/" onClick={closeMenu}>
            The hotel
          </a>
          <a aria-current={route === '/rooms' ? 'page' : undefined} href="#/rooms" onClick={closeMenu}>
            Rooms
          </a>
          <a aria-current={route === '/story' ? 'page' : undefined} href="#/story" onClick={closeMenu}>
            Our thinking
          </a>
          <a className="btn btn-primary nav-book" href="#/rooms" onClick={closeMenu}>
            Find your stay
            <Icon name="arrow" />
          </a>
        </nav>
      </div>
    </header>
  )
}

export default Header