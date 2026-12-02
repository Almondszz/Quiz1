import Icon from './Icon'

function RoomCard({ room, onBook }) {
  return (
    <article className="room-card card">
      <a aria-label={`View ${room.name} room`} className="room-image-wrap" href="#/rooms">
        <img alt={room.imageAlt} className="room-image" loading="lazy" src={room.image} />
        <span className="room-tag">{room.category}</span>
      </a>
      <div className="room-card-body">
        <div className="room-card-title">
          <div>
            <h3>{room.name}</h3>
            <p>{room.size} <span aria-hidden="true">·</span> {room.guests}</p>
          </div>
          <p className="room-rate"><strong>PHP 600</strong><span> / 6 hours</span></p>
        </div>
        <p className="room-description">{room.description}</p>
        <ul aria-label={`${room.name} features`} className="feature-list">
          {room.features.slice(0, 3).map((feature) => <li key={feature}>{feature}</li>)}
        </ul>
        <button className="room-card-link" onClick={() => onBook(room.name, room.maxGuests)} type="button">
          Explore this room <Icon name="arrow" />
        </button>
      </div>
    </article>
  )
}

export default RoomCard
