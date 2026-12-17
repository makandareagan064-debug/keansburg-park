import { useState } from 'react';

function Booking() {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('');
  const [ticket, setTicket] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');

  // Ticket prices
  const prices = {
    Child: 25000,
    Standard: 50000,
    VIP: 100000
  };

  // Calculate total
  const total = ticket ? prices[ticket] * quantity : 0;

  // Submit booking
  function handleBooking(e) {

    e.preventDefault();

    const newBooking = {
      id: Date.now(),
      name,
      email,
      date,
      ticket,
      quantity,
      total
    };

    const bookings =
      JSON.parse(localStorage.getItem('bookings')) || [];

    bookings.push(newBooking);

    localStorage.setItem(
      'bookings',
      JSON.stringify(bookings)
    );

    setMessage('Booking submitted successfully!');

    setName('');
    setEmail('');
    setDate('');
    setTicket('');
    setQuantity(1);
  }

  return (

    <section className="booking" id="booking">

      <div className="section-heading">

        <p className="section-subtitle">
          RESERVE YOUR ADVENTURE
        </p>

        <h2>Book Your Tickets</h2>

        <p>
          Plan ahead and get ready for an unforgettable experience.
        </p>

      </div>

      <form className="booking-form" onSubmit={handleBooking}>

        <div className="form-group">

          <label>Full Name</label>

          <input
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

        </div>

        <div className="form-group">

          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

        </div>

        <div className="form-group">

          <label>Visit Date</label>

          <input
            type="date"
            min={new Date().toLocaleDateString('en-CA')}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />

        </div>

        <div className="form-group">

          <label>Ticket Type</label>

          <select
            value={ticket}
            onChange={(e) => setTicket(e.target.value)}
            required
          >

            <option value="">Select ticket type</option>

            <option value="Child">Child - UGX 25,000</option>

            <option value="Standard">Standard - UGX 50,000</option>

            <option value="VIP">VIP - UGX 100,000</option>

          </select>

        </div>

        <div className="form-group">

          <label>Number of Tickets</label>

          <input
            type="number"
            min="1"
            max="20"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            required
          />

        </div>

        <div className="booking-total">

          <strong>Total Amount:</strong>

          <span>
            UGX {total.toLocaleString('en-UG')}
          </span>

        </div>

        <button
          type="submit"
          className="booking-submit"
          disabled={!ticket || quantity < 1 || quantity > 20}
        >
          Confirm Booking
        </button>

        {message && (
          <p className="booking-message">
            {message}
          </p>
        )}

      </form>

    </section>

  );
}

export default Booking;