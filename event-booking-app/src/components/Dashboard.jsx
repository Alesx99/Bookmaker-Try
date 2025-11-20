import './Dashboard.css';

function Dashboard({ stats, bookings }) {
  return (
    <div className="dashboard-container">
      <h2>Dashboard</h2>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📅</div>
          <div className="stat-content">
            <h3>{stats.totalEvents}</h3>
            <p>Eventi Totali</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🎫</div>
          <div className="stat-content">
            <h3>{stats.totalBookings.toLocaleString()}</h3>
            <p>Prenotazioni Totali</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>{stats.activeUsers.toLocaleString()}</h3>
            <p>Utenti Attivi</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>€{stats.revenue.toLocaleString()}</h3>
            <p>Ricavi Totali</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🔜</div>
          <div className="stat-content">
            <h3>{stats.upcomingEvents}</h3>
            <p>Prossimi Eventi</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3>{stats.completedEvents}</h3>
            <p>Eventi Completati</p>
          </div>
        </div>
      </div>
      <div className="bookings-section">
        <h3>Le Mie Prenotazioni</h3>
        {bookings.length > 0 ? (
          <div className="bookings-list">
            {bookings.map((booking, index) => (
              <div key={index} className="booking-item">
                <div className="booking-info">
                  <h4>{booking.eventName}</h4>
                  <p>{booking.tickets} biglietto{booking.tickets > 1 ? 'i' : ''}</p>
                  <p className="booking-date">{new Date().toLocaleDateString('it-IT')}</p>
                </div>
                <div className="booking-price">€{booking.totalPrice.toFixed(2)}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-bookings">
            <p>Nessuna prenotazione ancora</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
