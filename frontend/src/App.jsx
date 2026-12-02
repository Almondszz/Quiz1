import { useEffect, useState } from 'react'
import BookingForm from './components/BookingForm'
import Footer from './components/Footer'
import Header from './components/Header'
import HomePage from './screens/HomePage'
import NotFoundPage from './screens/NotFoundPage'
import RoomsPage from './screens/RoomsPage'
import StoryPage from './screens/StoryPage'
import './App.css'

function App() {
  const [route, setRoute] = useState(() => window.location.hash.slice(1) || '/')
  const [bookingOpen, setBookingOpen] = useState(false)
  const [bookingRoom, setBookingRoom] = useState(null)
  const [bookingGuestLimit, setBookingGuestLimit] = useState(null)

  useEffect(() => {
    function updateRoute() {
      setRoute(window.location.hash.slice(1) || '/')
      window.scrollTo(0, 0)
    }

    window.addEventListener('hashchange', updateRoute)
    return () => window.removeEventListener('hashchange', updateRoute)
  }, [])

  function openBooking(roomName = null, guestLimit = null) {
    setBookingRoom(roomName)
    setBookingGuestLimit(guestLimit)
    setBookingOpen(true)
  }

  return (
    <>
      <Header route={route} />
      {route === '/' && <HomePage onBook={openBooking} />}
      {route === '/rooms' && <RoomsPage onBook={openBooking} />}
      {route === '/story' && <StoryPage />}
      {!['/', '/rooms', '/story'].includes(route) && <NotFoundPage />}
      <Footer />
      {bookingOpen && (
        <BookingForm
          guestLimit={bookingGuestLimit}
          onClose={() => setBookingOpen(false)}
          selectedRoom={bookingRoom}
        />
      )}
    </>
  )
}

export default App
