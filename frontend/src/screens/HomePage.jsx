import landingPicture from '../assets/landingpic.jpg'
import HotelAmenities from '../components/HotelAmenities'
import Icon from '../components/Icon'
import RoomCard from '../components/RoomCard'
import SectionHeading from '../components/SectionHeading'
import StayRates from '../components/StayRates'
import { rooms } from '../data/hotel'

function HomePage({ onBook }) {
  return (
    <main>
      <section className="hero-section">
        <div className="container">
          <div className="hero-panel">
            <div className="hero-content">
              <span className="hero-kicker"><span /> LUXURY KIOSK HOTEL</span>
              <h1>A little room<br /><em>to unwind.</em></h1>
              <p>Comfortable rooms and flexible stays, with time to rest between wherever you’re headed next.</p>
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
            copy="Find the perfect room for your stay."
            eyebrow="A PLACE FOR EVERY PACE"
            link="#/rooms"
            linkLabel="See all rooms"
            title="Good things come in considered spaces."
          />
          <div className="room-grid">
            {rooms.slice(0, 3).map((room) => <RoomCard key={room.name} onBook={onBook} room={room} />)}
          </div>
          <p className="rate-note">From PHP 600 for a 6-hour stay. See all stay options below.</p>
        </div>
      </section>

      <StayRates />

      <section className="amenities-section section-space">
        <div className="container">
          <SectionHeading
            copy="Helpful services and small comforts, all under one roof."
            eyebrow="A LITTLE EXTRA"
            title="iOtel Amenities"
          />
          <HotelAmenities />
        </div>
      </section>

      <section className="story-teaser">
        <div className="container story-teaser-inner">
          <div className="story-copy">
            <span className="eyebrow">A HOTEL FOR ALL</span>
            <h2>A good stay should feel like a deep breath.</h2>
            <p>iOtel is at your service.</p>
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

export default HomePage
