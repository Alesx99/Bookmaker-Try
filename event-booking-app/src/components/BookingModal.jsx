import { useState } from 'react';
import './BookingModal.css';

function BookingModal({ event, onClose, onConfirm }) {
  const [tickets, setTickets] = useState(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const totalPrice = tickets * event.price;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (tickets > event.available) {
      alert(`Solo ${event.available} biglietti disponibili!`);
      return;
    }
    onConfirm({
      eventId: event.id,
      eventName: event.name,
      tickets,
      totalPrice,
      name,
      email,
      phone
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>×</button>
        <h2>Prenota: {event.name}</h2>
        <div className="event-info-summary">
          <p><strong>Data:</strong> {event.formattedDate}</p>
          <p><strong>Luogo:</strong> {event.location}</p>
          <p><strong>Disponibili:</strong> {event.available} biglietti</p>
        </div>
        <form onSubmit={handleSubmit} className="booking-form">
          <div className="form-group">
            <label>Numero di biglietti</label>
            <div className="ticket-selector">
              <button
                type="button"
                onClick={() => setTickets(Math.max(1, tickets - 1))}
                className="ticket-btn"
              >
                -
              </button>
              <input
                type="number"
                min="1"
                max={event.available}
                value={tickets}
                onChange={(e) => setTickets(Math.max(1, Math.min(event.available, parseInt(e.target.value) || 1)))}
                className="ticket-input"
              />
              <button
                type="button"
                onClick={() => setTickets(Math.min(event.available, tickets + 1))}
                className="ticket-btn"
              >
                +
              </button>
            </div>
          </div>
          <div className="form-group">
            <label>Nome completo *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Mario Rossi"
            />
          </div>
          <div className="form-group">
            <label>Email *</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="mario.rossi@email.com"
            />
          </div>
          <div className="form-group">
            <label>Telefono *</label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+39 123 456 7890"
            />
          </div>
          <div className="total-price">
            <span>Totale:</span>
            <span className="price">€{totalPrice.toFixed(2)}</span>
          </div>
          <button type="submit" className="confirm-button">
            Conferma Prenotazione
          </button>
        </form>
      </div>
    </div>
  );
}

export default BookingModal;
