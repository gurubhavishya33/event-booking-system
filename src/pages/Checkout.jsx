import { useState } from "react";
import "./Checkout.css";

function Checkout() {
  const [paymentMethod, setPaymentMethod] = useState("card");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Booking confirmed successfully!");
  };

  return (
    <div className="checkout-page">
      <div className="checkout-container">

        {/* Page Header */}
        <div className="checkout-header">
          <h1>Checkout</h1>
          <p>Complete your booking by providing the details below.</p>
        </div>

        <div className="checkout-content">

          {/* Left Side - Form */}
          <div className="checkout-form-section">

            {/* Contact Details */}
            <div className="checkout-card">
              <h2>Contact Details</h2>

              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </div>

            {/* Payment Details */}
            <div className="checkout-card">
              <h2>Payment Method</h2>

              <div className="payment-methods">

                <button
                  type="button"
                  className={`payment-option ${
                    paymentMethod === "card" ? "active" : ""
                  }`}
                  onClick={() => setPaymentMethod("card")}
                >
                  💳 Card
                </button>

                <button
                  type="button"
                  className={`payment-option ${
                    paymentMethod === "upi" ? "active" : ""
                  }`}
                  onClick={() => setPaymentMethod("upi")}
                >
                  📱 UPI
                </button>

                <button
                  type="button"
                  className={`payment-option ${
                    paymentMethod === "netbanking" ? "active" : ""
                  }`}
                  onClick={() => setPaymentMethod("netbanking")}
                >
                  🏦 Net Banking
                </button>

              </div>

              {paymentMethod === "card" && (
                <div className="payment-form">

                  <div className="form-group">
                    <label>Card Number</label>
                    <input
                      type="text"
                      name="cardNumber"
                      placeholder="1234 5678 9012 3456"
                      value={formData.cardNumber}
                      onChange={handleChange}
                      maxLength="19"
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Expiry Date</label>
                      <input
                        type="text"
                        name="expiry"
                        placeholder="MM/YY"
                        value={formData.expiry}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="form-group">
                      <label>CVV</label>
                      <input
                        type="password"
                        name="cvv"
                        placeholder="***"
                        value={formData.cvv}
                        onChange={handleChange}
                        maxLength="3"
                      />
                    </div>
                  </div>

                </div>
              )}

              {paymentMethod === "upi" && (
                <div className="payment-form">
                  <div className="form-group">
                    <label>UPI ID</label>
                    <input
                      type="text"
                      placeholder="example@upi"
                    />
                  </div>
                </div>
              )}

              {paymentMethod === "netbanking" && (
                <div className="payment-form">
                  <div className="form-group">
                    <label>Select Bank</label>
                    <select>
                      <option>Select your bank</option>
                      <option>State Bank of India</option>
                      <option>HDFC Bank</option>
                      <option>ICICI Bank</option>
                      <option>Axis Bank</option>
                      <option>Kotak Mahindra Bank</option>
                    </select>
                  </div>
                </div>
              )}

            </div>

          </div>

          {/* Right Side - Order Summary */}
          <div className="order-summary">

            <div className="checkout-card">
              <h2>Booking Summary</h2>

              <div className="event-info">
                <div className="event-image">
                  🎫
                </div>

                <div>
                  <h3>Tech Conference 2026</h3>
                  <p>📅 15 October 2026</p>
                  <p>📍 Hyderabad</p>
                </div>
              </div>

              <div className="summary-details">

                <div className="summary-row">
                  <span>Ticket Price</span>
                  <span>₹1,500</span>
                </div>

                <div className="summary-row">
                  <span>Quantity</span>
                  <span>1</span>
                </div>

                <div className="summary-row">
                  <span>Booking Fee</span>
                  <span>₹100</span>
                </div>

                <div className="summary-divider"></div>

                <div className="summary-row total">
                  <span>Total Amount</span>
                  <span>₹1,600</span>
                </div>

              </div>

              <form onSubmit={handleSubmit}>
                <button type="submit" className="confirm-button">
                  Confirm & Pay ₹1,600
                </button>
              </form>

              <p className="secure-text">
                🔒 Your payment information is secure
              </p>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Checkout;
