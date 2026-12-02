import { useState } from 'react'
import Icon from '../components/Icon'
import RoomCard from '../components/RoomCard'
import RoomFeatures from '../components/RoomFeatures'
import StayRates from '../components/StayRates'
import { rooms } from '../data/hotel'

function RoomsPage({ onBook }) {
  const [filter, setFilter] = useState('All rooms')
  const visibleRooms = rooms.filter((room) => filter === 'All rooms' || room.category === filter)

  return (
    <main className="page-main">
      <section className="page-intro container">
        <span className="eyebrow">A ROOM TO CALL YOURS</span>
        <h1>Find your kind<br /><em>of quiet.</em></h1>
        <p>Rooms full of comfort and character. Choose a flexible stay from 6 to 22 hours.</p>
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
      <RoomFeatures />
      <StayRates />
      <section className="rooms-promise">
        <div className="container rooms-promise-inner">
          <p>Every room comes with a proper night’s sleep, fast Wi-Fi, a considered minibar and our team just a message away.</p>
          <button className="text-link" onClick={() => onBook()} type="button">Ask us anything <Icon name="arrow" /></button>
        </div>
      </section>
    </main>
  )
}

export default RoomsPage
