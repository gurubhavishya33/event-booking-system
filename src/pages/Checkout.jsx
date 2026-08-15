import { useState } from 'react'
import './Checkout.css'

function Checkout() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [payment, setPayment] = useState('')

  const handleConfirmBooking = (e) => {
    e.preventDefault()

    if (!name || !phone || !email || !payment) {
      alert('Please fill all the details')
      return
    }

    alert('Booking Confirmed!')
  }

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>

      <section className="booking-summary">
        <h2>Booking Summary</h2>

        <p><strong>Event:</strong> Thaman's OG Concert</p>
        <p><strong>Venue:</strong> Hyderabad</p>
        <p><strong>Date:</strong> 25 August 2026</p>
        <p><strong>Time:</strong> 7:00 PM</p>
        <p><strong>Selected Seats:</strong> A1, A2</p>
        <p><strong>Total Price:</strong> ₹1998</p>
      </section>

      <section className="customer-details">
        <h2>Customer Details</h2>

        <form onSubmit={handleConfirmBooking}>
          <label>Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
          />

          <label>Phone Number</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter phone number"
          />

          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email"
          />

          <h2>Payment Method</h2>

          <label>
            <input
              type="radio"
              name="payment"
              value="UPI"
              checked={payment === 'UPI'}
              onChange={(e) => setPayment(e.target.value)}
            />
            UPI
          </label>

          <label>
            <input
              type="radio"
              name="payment"
              value="Card"
              checked={payment === 'Card'}
              onChange={(e) => setPayment(e.target.value)}
            />
            Card
          </label>

          <label>
            <input
              type="radio"
              name="payment"
              value="Cash"
              checked={payment === 'Cash'}
              onChange={(e) => setPayment(e.target.value)}
            />
            Cash
          </label>

          <button type="submit">
            Confirm Booking
          </button>
        </form>
      </section>
    </div>
  )
}

export default Checkout