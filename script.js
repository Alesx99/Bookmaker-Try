// Generatore di eventi casuali
const eventCategories = ['Concerti', 'Teatro', 'Sport', 'Conferenze', 'Mostre'];
const eventTitles = [
    'Concerto Rock in Piazza',
    'Spettacolo Teatrale Moderno',
    'Partita di Calcio',
    'Conferenza Tecnologica',
    'Mostra d\'Arte Contemporanea',
    'Festival Musicale Estivo',
    'Opera Lirica',
    'Torneo di Tennis',
    'Workshop di Programmazione',
    'Esposizione Fotografica',
    'Jazz Night',
    'Commedia Teatrale',
    'Maratona Cittadina',
    'Seminario di Marketing',
    'Galleria d\'Arte Moderna'
];

const locations = [
    'Arena Centrale',
    'Teatro Comunale',
    'Stadio Olimpico',
    'Centro Congressi',
    'Museo d\'Arte',
    'Piazza del Duomo',
    'Auditorium',
    'Palazzetto dello Sport',
    'Università',
    'Galleria d\'Arte'
];

// Genera un evento casuale
function generateRandomEvent() {
    const category = eventCategories[Math.floor(Math.random() * eventCategories.length)];
    const title = eventTitles[Math.floor(Math.random() * eventTitles.length)];
    const location = locations[Math.floor(Math.random() * locations.length)];
    
    // Data casuale nei prossimi 90 giorni
    const daysFromNow = Math.floor(Math.random() * 90);
    const eventDate = new Date();
    eventDate.setDate(eventDate.getDate() + daysFromNow);
    
    // Posti disponibili casuali (10-500)
    const totalSeats = Math.floor(Math.random() * 490) + 10;
    const bookedSeats = Math.floor(Math.random() * (totalSeats * 0.7)); // Max 70% prenotati
    const availableSeats = totalSeats - bookedSeats;
    
    // Prezzo casuale (15-150 euro)
    const price = (Math.random() * 135 + 15).toFixed(2);
    
    return {
        id: Date.now() + Math.random(),
        category,
        title,
        location,
        date: eventDate,
        totalSeats,
        bookedSeats,
        availableSeats,
        price: parseFloat(price)
    };
}

// Genera array di eventi
let events = [];
let bookings = JSON.parse(localStorage.getItem('bookings')) || [];

// Inizializza eventi
function initializeEvents() {
    // Genera un numero casuale di eventi (15-30)
    const numEvents = Math.floor(Math.random() * 16) + 15;
    events = [];
    for (let i = 0; i < numEvents; i++) {
        events.push(generateRandomEvent());
    }
    // Salva eventi nel localStorage
    localStorage.setItem('events', JSON.stringify(events));
    renderEvents();
    updateStatistics();
}

// Carica eventi dal localStorage o genera nuovi
function loadEvents() {
    const savedEvents = localStorage.getItem('events');
    if (savedEvents) {
        events = JSON.parse(savedEvents);
        // Converti le date da stringhe a oggetti Date
        events = events.map(event => ({
            ...event,
            date: new Date(event.date)
        }));
    } else {
        initializeEvents();
        return;
    }
    renderEvents();
    updateStatistics();
}

// Renderizza eventi
function renderEvents() {
    const container = document.getElementById('eventsContainer');
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const categoryFilter = document.getElementById('categoryFilter').value;
    
    let filteredEvents = events.filter(event => {
        const matchesSearch = event.title.toLowerCase().includes(searchTerm) ||
                            event.location.toLowerCase().includes(searchTerm);
        const matchesCategory = !categoryFilter || event.category === categoryFilter;
        return matchesSearch && matchesCategory;
    });
    
    if (filteredEvents.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>Nessun evento trovato</p></div>';
        return;
    }
    
    container.innerHTML = filteredEvents.map(event => {
        const dateStr = event.date.toLocaleDateString('it-IT', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        
        const isSoldOut = event.availableSeats === 0;
        
        return `
            <div class="event-card">
                <span class="event-category">${event.category}</span>
                <h3 class="event-title">${event.title}</h3>
                <p class="event-date">📅 ${dateStr}</p>
                <p class="event-location">📍 ${event.location}</p>
                <div class="event-info">
                    <div>
                        <div class="event-seats">${event.availableSeats} / ${event.totalSeats} posti disponibili</div>
                    </div>
                    <div class="event-price">€${event.price}</div>
                </div>
                <button class="btn btn-primary" 
                        onclick="openBookingModal(${event.id})" 
                        ${isSoldOut ? 'disabled' : ''}
                        style="width: 100%; margin-top: 1rem;">
                    ${isSoldOut ? 'Esaurito' : 'Prenota Ora'}
                </button>
            </div>
        `;
    }).join('');
}

// Apri modal prenotazione
function openBookingModal(eventId) {
    const event = events.find(e => e.id === eventId);
    if (!event) return;
    
    const modal = document.getElementById('bookingModal');
    const modalTitle = document.getElementById('modalEventTitle');
    const availableSeatsCount = document.getElementById('availableSeatsCount');
    const ticketQuantity = document.getElementById('ticketQuantity');
    
    modalTitle.textContent = `Prenota: ${event.title}`;
    availableSeatsCount.textContent = event.availableSeats;
    ticketQuantity.max = event.availableSeats;
    ticketQuantity.value = 1;
    
    modal.dataset.eventId = eventId;
    modal.classList.add('show');
    
    // Reset form
    document.getElementById('bookingForm').reset();
}

// Chiudi modal
function closeBookingModal() {
    const modal = document.getElementById('bookingModal');
    modal.classList.remove('show');
}

// Gestione prenotazione
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const modal = document.getElementById('bookingModal');
    const eventId = parseFloat(modal.dataset.eventId);
    const event = events.find(e => e.id === eventId);
    
    if (!event) return;
    
    const userName = document.getElementById('userName').value;
    const userEmail = document.getElementById('userEmail').value;
    const userPhone = document.getElementById('userPhone').value;
    const ticketQuantity = parseInt(document.getElementById('ticketQuantity').value);
    
    if (ticketQuantity > event.availableSeats) {
        alert('Non ci sono abbastanza posti disponibili!');
        return;
    }
    
    // Crea prenotazione
    const booking = {
        id: Date.now(),
        eventId: event.id,
        eventTitle: event.title,
        eventDate: event.date,
        eventLocation: event.location,
        userName,
        userEmail,
        userPhone,
        ticketQuantity,
        totalPrice: (event.price * ticketQuantity).toFixed(2),
        bookingDate: new Date()
    };
    
    bookings.push(booking);
    localStorage.setItem('bookings', JSON.stringify(bookings));
    
    // Aggiorna posti disponibili
    event.bookedSeats += ticketQuantity;
    event.availableSeats -= ticketQuantity;
    localStorage.setItem('events', JSON.stringify(events));
    
    alert(`Prenotazione confermata! Totale: €${booking.totalPrice}`);
    
    closeBookingModal();
    renderEvents();
    renderBookings();
    updateStatistics();
});

// Renderizza prenotazioni
function renderBookings() {
    const container = document.getElementById('bookingsContainer');
    
    if (bookings.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>Non hai ancora effettuato prenotazioni</p></div>';
        return;
    }
    
    container.innerHTML = bookings.map(booking => {
        const bookingDateStr = new Date(booking.bookingDate).toLocaleDateString('it-IT');
        const eventDateStr = new Date(booking.eventDate).toLocaleDateString('it-IT', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        return `
            <div class="booking-card">
                <div class="booking-info">
                    <h3>${booking.eventTitle}</h3>
                    <div class="booking-details">
                        <p><strong>Data evento:</strong> ${eventDateStr}</p>
                        <p><strong>Luogo:</strong> ${booking.eventLocation}</p>
                        <p><strong>Biglietti:</strong> ${booking.ticketQuantity}</p>
                        <p><strong>Totale:</strong> €${booking.totalPrice}</p>
                        <p><strong>Prenotato il:</strong> ${bookingDateStr}</p>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Aggiorna statistiche
function updateStatistics() {
    const totalEvents = events.length;
    const totalBookings = bookings.reduce((sum, b) => sum + b.ticketQuantity, 0);
    const availableSeats = events.reduce((sum, e) => sum + e.availableSeats, 0);
    const soldOutEvents = events.filter(e => e.availableSeats === 0).length;
    
    document.getElementById('totalEvents').textContent = totalEvents;
    document.getElementById('totalBookings').textContent = totalBookings;
    document.getElementById('availableSeats').textContent = availableSeats;
    document.getElementById('soldOutEvents').textContent = soldOutEvents;
}

// Event listeners
document.getElementById('searchInput').addEventListener('input', renderEvents);
document.getElementById('categoryFilter').addEventListener('change', renderEvents);
document.getElementById('cancelBooking').addEventListener('click', closeBookingModal);
document.querySelector('.close').addEventListener('click', closeBookingModal);

// Chiudi modal cliccando fuori
document.getElementById('bookingModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeBookingModal();
    }
});

// Smooth scroll per i link di navigazione
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Inizializza app
document.addEventListener('DOMContentLoaded', function() {
    loadEvents();
    renderBookings();
    
    // Aggiorna eventi ogni 5 minuti con nuovi eventi casuali
    setInterval(() => {
        // Aggiungi 1-3 nuovi eventi casuali
        const numNewEvents = Math.floor(Math.random() * 3) + 1;
        for (let i = 0; i < numNewEvents; i++) {
            events.push(generateRandomEvent());
        }
        // Rimuovi eventi passati (più di 7 giorni fa)
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        events = events.filter(event => event.date > sevenDaysAgo);
        
        localStorage.setItem('events', JSON.stringify(events));
        renderEvents();
        updateStatistics();
    }, 300000); // 5 minuti
});

// Esponi funzione globalmente per onclick
window.openBookingModal = openBookingModal;
