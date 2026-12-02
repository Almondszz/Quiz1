import { hotelAmenities } from '../data/hotel'

function HotelAmenities() {
  return (
    <ol className="hotel-amenities-grid">
      {hotelAmenities.map((amenity, index) => (
        <li className="hotel-amenity" key={amenity}>
          <span aria-hidden="true" className="hotel-amenity-number">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span>{amenity}</span>
        </li>
      ))}
    </ol>
  )
}

export default HotelAmenities
