import { useState } from 'react'
import './App.css'

const tableOptions = ['Indoor', 'Outdoor', 'VIP', 'Family Area']
const statusOptions = ['Pending', 'Confirmed', 'Cancelled']

function App() {
  const [customerName, setCustomerName] = useState('')
  const [guests, setGuests] = useState('')
  const [hour, setHour] = useState('')
  const [minute, setMinute] = useState('00')
  const [period, setPeriod] = useState('PM')
  const [tableType, setTableType] = useState('Indoor')
  const [reservationStatus, setReservationStatus] = useState('Pending')
  const [searchTerm, setSearchTerm] = useState('')
  const [reservations, setReservations] = useState([])
  const [nextId, setNextId] = useState(1)
  const [errorMessage, setErrorMessage] = useState('')

  const handleAddReservation = (event) => {
    event.preventDefault()
    setErrorMessage('')

    if (!customerName.trim() || !guests || !hour.trim() || !minute.trim()) {
      setErrorMessage('Please fill in all reservation fields.')
      return
    }

    const hourValue = Number(hour)
    const minuteValue = Number(minute)

    if (
      !Number.isInteger(hourValue) ||
      !Number.isInteger(minuteValue) ||
      hourValue < 1 ||
      hourValue > 12 ||
      minuteValue < 0 ||
      minuteValue > 59
    ) {
      setErrorMessage('Please enter a valid 12-hour time.')
      return
    }

    if (period === 'AM' && hourValue === 12 && minuteValue > 0) {
      setErrorMessage('The restaurant closes at 12:00 AM. Please choose an earlier time.')
      return
    }

    const formattedTime = `${hourValue}:${minuteValue.toString().padStart(2, '0')} ${period}`

    const newReservation = {
      id: nextId,
      customerName: customerName.trim(),
      guests: Number(guests),
      time: formattedTime,
      tableType,
      status: reservationStatus,
    }

    setReservations((prev) => [...prev, newReservation])
    setNextId((prev) => prev + 1)
    setCustomerName('')
    setGuests('')
    setHour('')
    setMinute('00')
    setPeriod('PM')
    setTableType('Indoor')
    setReservationStatus('Pending')
  }

  const handleCancelReservation = (id) => {
    setReservations((prev) => prev.filter((reservation) => reservation.id !== id))
  }

  const filteredReservations = reservations.filter((reservation) =>
    reservation.customerName.toLowerCase().includes(searchTerm.trim().toLowerCase()),
  )

  return (
    <div className="app-shell">
      <header className="hero-header">
        <div>
          <h1>Restaurant Reservations</h1>
          <p>Make a reservation for a table at our restaurant. </p>
        </div>
        <div className="summary">
          <strong>Total reservations:</strong>
          <span>{reservations.length}</span>
        </div>
      </header>

      <main className="content">
        <section className="form-section">
          <h2>Add a reservation</h2>
          <form onSubmit={handleAddReservation} className="reservation-form">
            <label>
              Customer Name
              <input
                type="text"
                value={customerName}
                onChange={(event) => setCustomerName(event.target.value)}
                placeholder="Ana"
              />
            </label>

            <label>
              Number of Guests
              <input
                type="number"
                min="1"
                value={guests}
                onChange={(event) => setGuests(event.target.value)}
                placeholder="4"
              />
            </label>

            <label>
              Reservation Time
              <div className="time-input-row">
                <input
                  type="number"
                  min="1"
                  max="12"
                  value={hour}
                  onChange={(event) => setHour(event.target.value)}
                  placeholder="7"
                />
                <span>:</span>
                <input
                  type="number"
                  min="0"
                  max="59"
                  value={minute}
                  onChange={(event) => setMinute(event.target.value)}
                  placeholder="00"
                />
                <select value={period} onChange={(event) => setPeriod(event.target.value)}>
                  <option value="AM">AM</option>
                  <option value="PM">PM</option>
                </select>
              </div>
            </label>

            <label>
              Table Type
              <select value={tableType} onChange={(event) => setTableType(event.target.value)}>
                {tableOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Reservation Status
              <select
                value={reservationStatus}
                onChange={(event) => setReservationStatus(event.target.value)}
              >
                {statusOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            {errorMessage && <p className="error-message">{errorMessage}</p>}
            <button type="submit" className="primary-button">
              Add Reservation
            </button>
          </form>
        </section>

        <section className="list-section">
          <div className="list-header">
            <h2>Reservations</h2>
            <label className="search-label">
              Search by customer name
              <input
                type="text"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search by customer name"
              />
            </label>
          </div>

          {filteredReservations.length > 0 ? (
            <div className="reservation-grid">
              {filteredReservations.map((reservation) => (
                <article className="reservation-card" key={reservation.id}>
                  <div className="card-row">
                    <span className="card-label">Customer:</span>
                    <strong>{reservation.customerName}</strong>
                  </div>
                  <div className="card-row">
                    <span className="card-label">Guests:</span>
                    <span>{reservation.guests}</span>
                  </div>
                  <div className="card-row">
                    <span className="card-label">Time:</span>
                    <span>{reservation.time}</span>
                  </div>
                  <div className="card-row">
                    <span className="card-label">Table:</span>
                    <span>{reservation.tableType}</span>
                  </div>
                  <div className="card-row">
                    <span className="card-label">Status:</span>
                    <span>{reservation.status}</span>
                  </div>
                  <button
                    type="button"
                    className="cancel-button"
                    onClick={() => handleCancelReservation(reservation.id)}
                  >
                    Cancel Reservation
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>No reservations yet.</p>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

export default App
