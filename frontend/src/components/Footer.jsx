import logo from '../assets/logo.png'
import { hotel } from '../data/hotel'
import Icon from './Icon'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <a aria-label="iOtel home" className="brand brand-footer" href="#/">
              <img alt="iOtel Luxury Kiosk Hotel" className="brand-logo" src={logo} />
            </a>
            <p>A little more calm in the middle of it all.</p>
          </div>
          <div className="footer-column">
            <span className="footer-heading">COME FIND US</span>
            <p>{hotel.address.join('\n')}</p>
            <a href={`https://maps.google.com/?q=${encodeURIComponent(hotel.address.join(' '))}`}>
              Get directions <Icon name="arrow" />
            </a>
          </div>
          <div className="footer-column">
            <span className="footer-heading">SAY HELLO</span>
            <a href={`tel:${hotel.phone.replace(/[^\d+]/g, '')}`}>{hotel.phone}</a>
            <a href={`mailto:${hotel.email}`}>{hotel.email}</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer