import { useEffect, useState } from 'react'
import Icon from './Icon'

function BookingForm({ selectedRoom, onClose }) {
  const [submitted, setSubmitted] = useState(false)
  const [arrival, setArrival] = useState('')
  const [departure, setDeparture] = useState('')
  const [guests, setGuests] = useState('2')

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
            <span className="eyebrow">YOUR CITY STAY, CONSIDERED</span>
            <h2 id="booking-title">A good start.</h2>
            <p>
              Your enquiry for {selectedRoom || 'a room at iOtel'} has been noted for{' '}
              {guests} {guests === '1' ? 'guest' : 'guests'}
              {arrival && departure ? `, ${arrival} to ${departure}` : ''}. Our small team will be in touch soon.
            </p>
            <button className="btn btn-primary" onClick={onClose} type="button">
              Lovely, thanks
            </button>
          </div>
        ) : (
          <>
            <span className="eyebrow">A BETTER KIND OF CHECK-IN</span>
            <h2 id="booking-title">Make yourself at home.</h2>
            <p className="booking-intro">Tell us a little about your stay and we’ll take it from here.</p>
            <form className="booking-form" onSubmit={handleSubmit}>
              {selectedRoom && <p className="selected-room">Your room: <strong>{selectedRoom}</strong></p>}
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
                  <option value="1">1 guest</option>
                  <option value="2">2 guests</option>
                  <option value="3">3 guests</option>
                </select>
              </label>
              <button className="btn btn-primary booking-submit" type="submit">
                Ask about a room <Icon name="arrow" />
              </button>
            </form>
            <p className="booking-note">No payment needed. Just a note to our reservations team.</p>
          </>
        )}
      </section>
    </div>
  )
}

export default BookingForm
