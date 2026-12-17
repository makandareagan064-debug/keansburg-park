import { useState } from 'react';

function Admin() {
  const [bookings, setBookings] = useState(() => {
    return JSON.parse(localStorage.getItem('bookings')) || [];
  });

  function refreshBookings() {
    const savedBookings =
      JSON.parse(localStorage.getItem('bookings')) || [];

    setBookings(savedBookings);
  }

  function deleteBooking(id) {
    const updatedBookings = bookings.filter(
      (booking) => booking.id !== id
    );

    localStorage.setItem('bookings', JSON.stringify(updatedBookings));
    setBookings(updatedBookings);
  }

  const totalRevenue = bookings.reduce(
    (total, booking) => total + booking.total,
    0
  );

  return (
    <section className="admin-section" id="admin">

      <div className="section-heading">
        <p className="section-subtitle">MANAGEMENT PANEL</p>
        <h2>Admin Dashboard</h2>
        <p>Manage and monitor customer bookings.</p>
      </div>

      <div className="admin-summary">
        <div className="admin-card">
          <h3>Total Bookings</h3>
          <p>{bookings.length}</p>
        </div>

        <div className="admin-card">
          <h3>Total Revenue</h3>
          <p>UGX {totalRevenue.toLocaleString('en-UG')}</p>
        </div>
      </div>

      <button
        className="booking-submit"
        onClick={refreshBookings}
      >
        Refresh Bookings
      </button>

      <h3 className="admin-list-title">Customer Bookings</h3>

      {bookings.length === 0 ? (
        <p>No bookings have been submitted yet.</p>
      ) : (
        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Visit Date</th>
                <th>Ticket</th>
                <th>Quantity</th>
                <th>Total</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.id}>
                  <td>{booking.name}</td>
                  <td>{booking.email}</td>
                  <td>{booking.date}</td>
                  <td>{booking.ticket}</td>
                  <td>{booking.quantity}</td>
                  <td>UGX {booking.total.toLocaleString('en-UG')}</td>
                  <td>
                    <button
                      className="delete-booking"
                      onClick={() => deleteBooking(booking.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default Admin;