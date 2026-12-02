import { useEffect, useState } from 'react'
import landingPicture from './assets/landingpic.jpg'
import BookingForm from './components/BookingForm'
import Footer from './components/Footer'
import Header from './components/Header'
import HotelFeatures from './components/HotelFeatures'
import Icon from './components/Icon'
import RoomCard from './components/RoomCard'
import SectionHeading from './components/SectionHeading'
import StayRates from './components/StayRates'
import { rooms } from './data/hotel'
import './App.css'

function HomePage({ onBook }) {
  return (
    <main>
      <section className="hero-section">
        <div className="container">
          <div className="hero-panel">
            <div className="hero-content">
              <span className="hero-kicker"><span /> LUXURY KIOSK HOTEL</span>
              <h1>A little room<br /><em>to slow down.</em></h1>
              <p>Thoughtful rooms and flexible stays, with time to rest between wherever you’re headed next.</p>
              <a className="btn btn-primary hero-cta" href="#/rooms">
                Find your stay <Icon name="arrow" />
              </a>
            </div>
            <img
              alt="iOtel weekend stay promotion with a warmly lit guest room"
              className="hero-image"
              fetchPriority="high"
              src={landingPicture}
            />
          </div>
        </div>
      </section>
      <section className="rooms-preview section-space" id="rooms">
        <div className="container">
          <SectionHeading
            copy="No two stays are quite the same. Find the room that fits yours."
            eyebrow="A PLACE FOR EVERY PACE"
            link="#/rooms"
            linkLabel="See all rooms"
            title="Good things come in considered spaces."
          />
          <div className="room-grid">
            {rooms.slice(0, 3).map((room) => <RoomCard key={room.name} onBook={onBook} room={room} />)}
          </div>
          <p className="rate-note"><span>✳</span> From PHP 600 for a 6-hour stay. See all stay options below.</p>
        </div>
      </section>
      <StayRates />
      <section className="thoughtful-section section-space">
        <div className="container">
          <SectionHeading
            copy="Luxury isn’t about having more. It’s about getting the details right."
            eyebrow="THE iOTEL DIFFERENCE"
            title="A little less fuss. A lot more feeling."
          />
          <HotelFeatures />
        </div>
      </section>
      <section className="story-teaser">
        <div className="container story-teaser-inner">
          <div className="story-copy">
            <span className="eyebrow">A CITY HOTEL WITH A HUMAN SIDE</span>
            <h2>We believe a good stay should feel like a deep breath.</h2>
            <p>iOtel is a fictional independent hotel concept, imagined for travellers who want the energy of the city without carrying it back to their room.</p>
            <a className="text-link" href="#/story">A little more about us <Icon name="arrow" /></a>
          </div>
          <div className="story-aside">
            <p>Thoughtful rooms.<br />Time to slow down.</p>
          </div>
        </div>
      </section>
    </main>
  )
}

function RoomsPage({ onBook }) {
  const [filter, setFilter] = useState('All rooms')
  const visibleRooms = rooms.filter((room) => filter === 'All rooms' || room.category === filter)

  return (
    <main className="page-main">
      <section className="page-intro container">
        <span className="eyebrow">A ROOM TO CALL YOURS</span>
        <h1>Find your kind<br /><em>of quiet.</em></h1>
        <p>Three distinctive rooms, each with its own character. Choose a flexible stay from 6 to 22 hours.</p>
      </section>
      <section className="container rooms-page-section">
        <div className="room-filters" aria-label="Filter rooms">
          {['All rooms', 'Essential', 'Signature'].map((option) => (
            <button
              aria-pressed={filter === option}
              className={`filter-button ${filter === option ? 'is-active' : ''}`}
              key={option}
              onClick={() => setFilter(option)}
              type="button"
            >
              {option}
            </button>
          ))}
          <span className="room-count">{visibleRooms.length} considered spaces</span>
        </div>
        <div className="room-grid room-grid-full">
          {visibleRooms.map((room) => <RoomCard key={room.name} onBook={onBook} room={room} />)}
        </div>
      </section>
      <StayRates />
      <section className="rooms-promise">
        <div className="container rooms-promise-inner">
          <Icon name="spark" />
          <p>Every room comes with a proper night’s sleep, fast Wi-Fi, a considered minibar and our team just a message away.</p>
          <button className="text-link" onClick={() => onBook()} type="button">Ask us anything <Icon name="arrow" /></button>
        </div>
      </section>
    </main>
  )
}

function StoryPage() {
  return (
    <main className="page-main story-page">
      <section className="page-intro container">
        <span className="eyebrow">A NOTE ON WHY WE’RE HERE</span>
        <h1>Good hospitality<br /><em>is a feeling.</em></h1>
        <p>iOtel is an independent hotel concept built around a simple idea: thoughtful design can make even a short stay feel like time well spent.</p>
      </section>
      <section className="story-principles">
        <div className="container">
          <article className="principle-row">
            <span className="principle-number">01</span>
            <div><span className="eyebrow">OUR POINT OF VIEW</span><h2>Small can feel generous.</h2></div>
            <p>We make the most of every square metre without asking you to compromise on comfort. The details are quiet; the feeling stays with you.</p>
          </article>
          <article className="principle-row">
            <span className="principle-number">02</span>
            <div><span className="eyebrow">OUR KIND OF LUXURY</span><h2>Time is the real upgrade.</h2></div>
            <p>A seamless check-in, a good night’s sleep and a person who remembers your coffee. The best extras make your day feel more like your own.</p>
          </article>
          <article className="principle-row">
            <span className="principle-number">03</span>
            <div><span className="eyebrow">OUR TEAM</span><h2>Local at heart, always.</h2></div>
            <p>Our fictional iOtel team is a small crew of city people, good listeners and thoughtful hosts. We share favourite corners, never a rehearsed script.</p>
          </article>
        </div>
      </section>
      <section className="story-quote">
        <div className="container">
          <span className="eyebrow">THE iOTEL PROMISE</span>
          <blockquote>“Come for the city.<br />Leave feeling <em>more like yourself.</em>”</blockquote>
          <span className="quote-signature">A little thought from all of us at iOtel</span>
        </div>
      </section>
      <section className="story-footnote container">
        <div><span className="eyebrow">A REAL-WORLD REFERENCE</span><h2>Inspired by a smarter kind of stay.</h2></div>
        <p>This student redesign takes inspiration from YOTEL’s compact, design-led approach to city and airport hotels. iOtel, its Angeles City address, room inventory, rates and team are fictional and are not affiliated with YOTEL.</p>
      </section>
    </main>
  )
}

function NotFoundPage() {
  return (
    <main className="page-main not-found container">
      <span className="eyebrow">A SMALL DETOUR</span>
      <h1>We can’t find<br /><em>that room.</em></h1>
      <a className="btn btn-primary" href="#/">Back to the hotel <Icon name="arrow" /></a>
    </main>
  )
}

function App() {
  const [route, setRoute] = useState(() => window.location.hash.slice(1) || '/')
  const [bookingRoom, setBookingRoom] = useState(null)

  useEffect(() => {
    function updateRoute() {
      setRoute(window.location.hash.slice(1) || '/')
      window.scrollTo(0, 0)
    }

    window.addEventListener('hashchange', updateRoute)
    return () => window.removeEventListener('hashchange', updateRoute)
  }, [])

  function openBooking(roomName = null) {
    setBookingRoom(roomName)
  }

  return (
    <>
      <Header route={route} />
      {route === '/' && <HomePage onBook={openBooking} />}
      {route === '/rooms' && <RoomsPage onBook={openBooking} />}
      {route === '/story' && <StoryPage />}
      {!['/', '/rooms', '/story'].includes(route) && <NotFoundPage />}
      <Footer />
      {bookingRoom !== null && <BookingForm onClose={() => setBookingRoom(null)} selectedRoom={bookingRoom} />}
    </>
  )
}

export default App
