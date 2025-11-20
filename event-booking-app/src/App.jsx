import { useState, useEffect } from 'react';
import Header from './components/Header';
import EventList from './components/EventList';
import BookingModal from './components/BookingModal';
import Dashboard from './components/Dashboard';
import { generateRandomEvents, generateStats } from './data/events';
import './App.css';

function App() {
  const [events, setEvents] = useState([]);
  const [stats, setStats] = useState({});
  const [bookings, setBookings] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [currentView, setCurrentView] = useState('events');

  useEffect(() => {
    // Genera eventi casuali al caricamento
    const randomEvents = generateRandomEvents(25);
    setEvents(randomEvents);
    
    // Genera statistiche casuali
    const randomStats = generateStats();
    setStats(randomStats);
  }, []);

  const handleBook = (event) => {
    setSelectedEvent(event);
  };

  const handleCloseModal = () => {
    setSelectedEvent(null);
  };

  const handleConfirmBooking = (bookingData) => {
    // Aggiorna gli eventi con la nuova prenotazione
    setEvents(prevEvents =>
      prevEvents.map(event =>
        event.id === bookingData.eventId
          ? {
              ...event,
              booked: event.booked + bookingData.tickets,
              available: event.available - bookingData.tickets
            }
          : event
      )
    );

    // Aggiungi la prenotazione alla lista
    setBookings(prev => [...prev, bookingData]);

    // Aggiorna le statistiche
    setStats(prev => ({
      ...prev,
      totalBookings: prev.totalBookings + bookingData.tickets,
      revenue: prev.revenue + bookingData.totalPrice
    }));

    alert(`Prenotazione confermata! Hai prenotato ${bookingData.tickets} biglietto${bookingData.tickets > 1 ? 'i' : ''} per ${bookingData.eventName}`);
    setSelectedEvent(null);
  };

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <div className="view-switcher">
          <button
            className={`view-btn ${currentView === 'events' ? 'active' : ''}`}
            onClick={() => setCurrentView('events')}
          >
            Eventi
          </button>
          <button
            className={`view-btn ${currentView === 'dashboard' ? 'active' : ''}`}
            onClick={() => setCurrentView('dashboard')}
          >
            Dashboard
          </button>
        </div>
        
        {currentView === 'events' && (
          <EventList events={events} onBook={handleBook} />
        )}
        
        {currentView === 'dashboard' && (
          <Dashboard stats={stats} bookings={bookings} />
        )}
      </main>

      {selectedEvent && (
        <BookingModal
          event={selectedEvent}
          onClose={handleCloseModal}
          onConfirm={handleConfirmBooking}
        />
      )}
    </div>
  );
}

export default App;
