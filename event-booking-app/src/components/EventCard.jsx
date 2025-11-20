import './EventCard.css';

function EventCard({ event, onBook }) {
  const progress = (event.booked / event.maxCapacity) * 100;

  return (
    <div className="event-card">
      <div className="event-image">
        <img src={event.image} alt={event.name} />
        <div className="event-type-badge">{event.type}</div>
      </div>
      <div className="event-content">
        <h3>{event.name}</h3>
        <p className="event-description">{event.description}</p>
        <div className="event-details">
          <div className="detail-item">
            <span className="detail-label">📍</span>
            <span>{event.location}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">📅</span>
            <span>{event.formattedDate}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">👤</span>
            <span>{event.organizer}</span>
          </div>
        </div>
        <div className="event-capacity">
          <div className="capacity-info">
            <span>{event.booked} / {event.maxCapacity} prenotati</span>
            <span className="available">{event.available} disponibili</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
        <div className="event-footer">
          <div className="event-price">€{event.price}</div>
          <button className="book-button" onClick={() => onBook(event)}>
            Prenota Ora
          </button>
        </div>
      </div>
    </div>
  );
}

export default EventCard;
