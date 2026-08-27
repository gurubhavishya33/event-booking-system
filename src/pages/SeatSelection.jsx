import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import './SeatSelection.css'

function SeatSelection() {
  const location = useLocation()
  const navigate = useNavigate()

  // Event details received from the previous page
  const event = location.state || {
    eventName: 'Sid Sriram Live Show',
    venue: 'Hyderabad',
    date: '15 September 2026',
    time: '6:30 PM',
    ticketPrice: 999,
  }

  // Already booked seats
  const bookedSeats = [5, 12, 27]

  const [selectedSeats, setSelectedSeats] = useState([])

  const handleSeatClick = (seatNumber) => {
    if (bookedSeats.includes(seatNumber)) {
      return
    }

    if (selectedSeats.includes(seatNumber)) {
      setSelectedSeats(
        selectedSeats.filter((seat) => seat !== seatNumber)
      )
    } else {
      setSelectedSeats([...selectedSeats, seatNumber])
    }
  }

  const totalPrice = selectedSeats.length * event.ticketPrice

  const handleContinue = () => {
    if (selectedSeats.length === 0) {
      alert('Please select at least one seat')
      return
    }

    navigate('/checkout', {
      state: {
        eventName: event.eventName,
        venue: event.venue,
        date: event.date,
        time: event.time,
        selectedSeats: selectedSeats,
        totalPrice: totalPrice,
        ticketPrice: event.ticketPrice,
      },
    })
  }

  return (
    <div className="seat-page">
      <div className="seat-card">

        <h1>Choose Your Seat</h1>

        <p className="seat-subtitle">
          Select your preferred seat for the event.
        </p>

        {/* Event Name */}
        <div className="seat-event-name">
          {event.eventName}
        </div>

        {/* Stage */}
        <div className="stage">
          STAGE
        </div>

        {/* Seats */}
        <div className="seat-grid">
          {Array.from({ length: 40 }, (_, index) => {
            const seatNumber = index + 1

            const isBooked = bookedSeats.includes(seatNumber)
            const isSelected = selectedSeats.includes(seatNumber)

            return (
              <button
                key={seatNumber}
                className={`seat ${
                  isBooked
                    ? 'booked'
                    : isSelected
                    ? 'selected'
                    : 'available'
                }`}
                onClick={() => handleSeatClick(seatNumber)}
                disabled={isBooked}
              >
                {seatNumber}
              </button>
            )
          })}
        </div>

        {/* Legend */}
        <div className="seat-legend">

          <div className="legend-item">
            <span className="legend-circle available-circle"></span>
            Available
          </div>

          <div className="legend-item">
            <span className="legend-circle selected-circle"></span>
            Selected
          </div>

          <div className="legend-item">
            <span className="legend-circle booked-circle"></span>
            Booked
          </div>

        </div>

        {/* Selection Information */}
        <div className="selection-info">

          <p>
            <strong>Selected Seats:</strong>{' '}
            {selectedSeats.length > 0
              ? selectedSeats.join(', ')
              : 'None'}
          </p>

          <p>
            <strong>Total Price:</strong> ₹{totalPrice}
          </p>

        </div>

        {/* Continue */}
        <button
          className="continue-btn"
          onClick={handleContinue}
        >
          Continue Booking
        </button>

      </div>
    </div>
  )
}

export default SeatSelection