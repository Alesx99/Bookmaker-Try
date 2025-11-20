import { useState } from 'react';
import EventCard from './EventCard';
import './EventList.css';

function EventList({ events, onBook }) {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const eventTypes = ['all', ...new Set(events.map(e => e.type))];

  const filteredEvents = events.filter(event => {
    const matchesFilter = filter === 'all' || event.type === filter;
    const matchesSearch = event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="event-list-container">
      <div className="filters-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="Cerca eventi..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="filter-buttons">
          {eventTypes.map(type => (
            <button
              key={type}
              className={`filter-btn ${filter === type ? 'active' : ''}`}
              onClick={() => setFilter(type)}
            >
              {type === 'all' ? 'Tutti' : type}
            </button>
          ))}
        </div>
      </div>
      <div className="events-grid">
        {filteredEvents.length > 0 ? (
          filteredEvents.map(event => (
            <EventCard key={event.id} event={event} onBook={onBook} />
          ))
        ) : (
          <div className="no-events">
            <p>Nessun evento trovato</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default EventList;
