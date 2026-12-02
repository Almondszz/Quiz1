import landingPicture from '../assets/landingpic.jpg'
import HotelFeatures from '../components/HotelFeatures'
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

export default HomePage
