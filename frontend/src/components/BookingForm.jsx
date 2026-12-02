import { useEffect, useState } from 'react'
import { stayRates } from '../data/hotel'
import Icon from './Icon'

function BookingForm({ selectedRoom, guestLimit, onClose }) {
  const [submitted, setSubmitted] = useState(false)
  const [arrival, setArrival] = useState('')
  const [departure, setDeparture] = useState('')
  const maxGuests = guestLimit ?? 3
  const [guests, setGuests] = useState(String(Math.min(2, maxGuests)))
  const [stayRateName, setStayRateName] = useState(stayRates[0].name)
  const selectedRate = stayRates.find((rate) => rate.name === stayRateName) ?? stayRates[0]
  const guestOptions = Array.from({ length: maxGuests }, (_, index) => index + 1)

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [onClose])

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="booking-backdrop" onClick={onClose}>
      <section
        aria-labelledby="booking-title"
        aria-modal="true"
        className="booking-dialog"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
      >
        <button aria-label="Close booking form" className="dialog-close" onClick={onClose} type="button">
          <Icon name="close" />
        </button>
        {submitted ? (
          <div className="booking-confirmation">
            <span className="eyebrow">A stay you won't regret</span>
            <h2 id="booking-title">WELCOME.</h2>
            <p>
              Your enquiry for {selectedRoom || 'a room at iOtel'} is for {selectedRate.duration} ({selectedRate.price}) for{' '}
              {guests} {guests === '1' ? 'guest' : 'guests'}
              {arrival && departure ? `, ${arrival} to ${departure}` : ''}.
            </p>
            <p className="booking-note">This is a demo only; no reservation has been sent.</p>
            <button className="btn btn-primary" onClick={onClose} type="button">
              Thanks
            </button>
          </div>
        ) : (
          <>
            <span className="eyebrow">CHECK-IN</span>
            <h2 id="booking-title">Make yourself at home.</h2>
            <p className="booking-intro">When would you like to stay?</p>
            <form className="booking-form" onSubmit={handleSubmit}>
              {selectedRoom && <p className="selected-room">Your room: <strong>{selectedRoom}</strong></p>}
              <label>
                Stay duration
                <select
                  className="form-select"
                  onChange={(event) => setStayRateName(event.target.value)}
                  required
                  value={stayRateName}
                >
                  {stayRates.map((rate) => (
                    <option key={rate.name} value={rate.name}>
                      {rate.duration} — {rate.price}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Arrival
                <input className="form-control" onChange={(event) => setArrival(event.target.value)} required type="date" value={arrival} />
              </label>
              <label>
                Departure
                <input className="form-control" min={arrival || undefined} onChange={(event) => setDeparture(event.target.value)} required type="date" value={departure} />
              </label>
              <label>
                Guests
                <select className="form-select" onChange={(event) => setGuests(event.target.value)} value={guests}>
                  {guestOptions.map((guestCount) => (
                    <option key={guestCount} value={guestCount}>
                      {guestCount} {guestCount === 1 ? 'guest' : 'guests'}
                    </option>
                  ))}
                </select>
              </label>
              <button className="btn btn-primary booking-submit" type="submit">
                Ask about a room <Icon name="arrow" />
              </button>
            </form>
            <p className="booking-note">This is a demo form; no reservation is sent.</p>
          </>
        )}
      </section>
    </div>
  )
}

export default BookingForm
