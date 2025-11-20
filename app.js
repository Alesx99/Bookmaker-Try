// Database di eventi casuali
const teamNames = {
    calcio: [
        'Juventus', 'Inter Milan', 'AC Milan', 'Napoli', 'Roma', 'Lazio', 'Atalanta', 'Fiorentina',
        'Real Madrid', 'Barcelona', 'Manchester United', 'Liverpool', 'Bayern Monaco', 'PSG',
        'Arsenal', 'Chelsea', 'Borussia Dortmund', 'Ajax', 'Benfica', 'Porto'
    ],
    basket: [
        'Lakers', 'Warriors', 'Celtics', 'Heat', 'Bulls', 'Knicks', 'Nets', 'Clippers',
        'Olimpia Milano', 'Virtus Bologna', 'Barcelona', 'Real Madrid', 'CSKA Mosca',
        'Fenerbahce', 'Maccabi Tel Aviv', 'Zalgiris', 'Panathinaikos', 'Efes Istanbul'
    ],
    tennis: [
        'Novak Djokovic', 'Carlos Alcaraz', 'Daniil Medvedev', 'Jannik Sinner', 'Stefanos Tsitsipas',
        'Casper Ruud', 'Holger Rune', 'Taylor Fritz', 'Andrey Rublev', 'Tommy Paul',
        'Iga Swiatek', 'Aryna Sabalenka', 'Coco Gauff', 'Elena Rybakina', 'Jessica Pegula',
        'Ons Jabeur', 'Caroline Garcia', 'Maria Sakkari', 'Petra Kvitova', 'Marketa Vondrousova'
    ],
    pallavolo: [
        'Perugia', 'Trento', 'Modena', 'Milano', 'Civitanova', 'Verona', 'Piacenza', 'Monza',
        'Conegliano', 'Novara', 'Scandicci', 'Busto Arsizio', 'Kazan', 'Istanbul', 'Vakifbank'
    ],
    rugby: [
        'All Blacks', 'Springboks', 'Wallabies', 'Inghilterra', 'Francia', 'Irlanda', 'Galles', 'Scozia',
        'Italia', 'Argentina', 'Zebre', 'Benetton', 'Tolone', 'Racing 92', 'Saracens'
    ]
};

const tournaments = {
    calcio: ['Serie A', 'Champions League', 'Europa League', 'Coppa Italia', 'Premier League', 'La Liga', 'Bundesliga'],
    basket: ['NBA', 'Euroleague', 'Serie A', 'Eurocup', 'NCAA'],
    tennis: ['ATP Masters 1000', 'WTA 1000', 'Grand Slam', 'ATP 500', 'WTA 500'],
    pallavolo: ['SuperLega', 'Champions League', 'Coppa Italia', 'Serie A1 Femminile'],
    rugby: ['Six Nations', 'Rugby Championship', 'Top 14', 'URC', 'Premiership']
};

const sportIcons = {
    calcio: '⚽',
    basket: '🏀',
    tennis: '🎾',
    pallavolo: '🏐',
    rugby: '🏉'
};

// Stato dell'applicazione
let allEvents = [];
let bookings = [];
let currentFilter = 'all';
let balance = 1000.00;

// Funzioni di utilità per generare dati casuali
function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomFloat(min, max, decimals = 2) {
    return (Math.random() * (max - min) + min).toFixed(decimals);
}

function randomElement(array) {
    return array[Math.floor(Math.random() * array.length)];
}

function getRandomTeams(sport, count = 2) {
    const teams = [...teamNames[sport]];
    const selected = [];
    for (let i = 0; i < count; i++) {
        const index = randomInt(0, teams.length - 1);
        selected.push(teams.splice(index, 1)[0]);
    }
    return selected;
}

function generateRandomTime() {
    const now = new Date();
    const options = [
        { type: 'live', label: 'LIVE', time: now },
        { type: 'today', label: 'Oggi', time: new Date(now.getTime() + randomInt(1, 8) * 3600000) },
        { type: 'today', label: 'Oggi', time: new Date(now.getTime() + randomInt(1, 8) * 3600000) },
        { type: 'tomorrow', label: 'Domani', time: new Date(now.getTime() + 24 * 3600000 + randomInt(1, 8) * 3600000) },
        { type: 'week', label: 'Questa settimana', time: new Date(now.getTime() + randomInt(2, 7) * 24 * 3600000) }
    ];
    return randomElement(options);
}

// Genera eventi casuali
function generateEvents(count = 30) {
    const events = [];
    const sports = Object.keys(teamNames);
    
    for (let i = 0; i < count; i++) {
        const sport = randomElement(sports);
        const teams = getRandomTeams(sport, sport === 'tennis' ? 2 : 2);
        const timeInfo = generateRandomTime();
        const isLive = timeInfo.type === 'live';
        
        const event = {
            id: `event_${Date.now()}_${i}`,
            sport: sport,
            sportIcon: sportIcons[sport],
            tournament: randomElement(tournaments[sport]),
            teams: teams,
            time: timeInfo.time,
            timeLabel: timeInfo.label,
            isLive: isLive,
            score: isLive ? [randomInt(0, 5), randomInt(0, 5)] : null,
            odds: {
                home: randomFloat(1.20, 5.50),
                draw: sport === 'calcio' || sport === 'rugby' ? randomFloat(2.50, 4.50) : null,
                away: randomFloat(1.20, 5.50)
            }
        };
        
        events.push(event);
    }
    
    // Ordina per tempo
    events.sort((a, b) => {
        if (a.isLive && !b.isLive) return -1;
        if (!a.isLive && b.isLive) return 1;
        return a.time - b.time;
    });
    
    return events;
}

// Formatta data e ora
function formatDateTime(date) {
    const now = new Date();
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    
    if (date.toDateString() === now.toDateString()) {
        return `Oggi ${hours}:${minutes}`;
    } else if (date.toDateString() === new Date(now.getTime() + 24 * 3600000).toDateString()) {
        return `Domani ${hours}:${minutes}`;
    } else {
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        return `${day}/${month} ${hours}:${minutes}`;
    }
}

// Render eventi
function renderEvents(events) {
    const container = document.getElementById('events-container');
    
    if (events.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 3rem; color: var(--dark-gray);">
                <h3>Nessun evento trovato</h3>
                <p>Prova a modificare i filtri di ricerca</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = events.map(event => {
        const hasDraw = event.odds.draw !== null;
        const isBooked = (eventId, type) => {
            return bookings.some(b => b.eventId === eventId && b.betType === type);
        };
        
        return `
            <div class="event-card" data-sport="${event.sport}">
                <div class="event-header">
                    <div class="event-sport">
                        <span>${event.sportIcon}</span>
                        <span>${event.sport.charAt(0).toUpperCase() + event.sport.slice(1)}</span>
                        <span style="opacity: 0.7; font-size: 0.85rem;">| ${event.tournament}</span>
                    </div>
                    <div class="event-time ${event.isLive ? 'live' : ''}">
                        ${event.isLive ? '<span class="live-dot"></span> LIVE' : formatDateTime(event.time)}
                    </div>
                </div>
                <div class="event-body">
                    <div class="event-teams">
                        <div class="team">
                            <span class="team-name">${event.teams[0]}</span>
                            ${event.score ? `<span class="score">${event.score[0]}</span>` : ''}
                        </div>
                        <div class="team">
                            <span class="team-name">${event.teams[1]}</span>
                            ${event.score ? `<span class="score">${event.score[1]}</span>` : ''}
                        </div>
                    </div>
                    <div class="event-odds">
                        <button class="odd-btn ${isBooked(event.id, '1') ? 'selected' : ''}" 
                                onclick="addBooking('${event.id}', '1', ${event.odds.home})">
                            <span class="odd-label">1</span>
                            <span class="odd-value">${event.odds.home}</span>
                        </button>
                        ${hasDraw ? `
                            <button class="odd-btn ${isBooked(event.id, 'X') ? 'selected' : ''}" 
                                    onclick="addBooking('${event.id}', 'X', ${event.odds.draw})">
                                <span class="odd-label">X</span>
                                <span class="odd-value">${event.odds.draw}</span>
                            </button>
                        ` : ''}
                        <button class="odd-btn ${isBooked(event.id, '2') ? 'selected' : ''}" 
                                onclick="addBooking('${event.id}', '2', ${event.odds.away})">
                            <span class="odd-label">2</span>
                            <span class="odd-value">${event.odds.away}</span>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Aggiungi/Rimuovi booking
function addBooking(eventId, betType, odd) {
    const event = allEvents.find(e => e.id === eventId);
    if (!event) return;
    
    // Controlla se già esiste
    const existingIndex = bookings.findIndex(b => b.eventId === eventId);
    
    if (existingIndex !== -1) {
        // Se stesso tipo, rimuovi
        if (bookings[existingIndex].betType === betType) {
            bookings.splice(existingIndex, 1);
        } else {
            // Altrimenti aggiorna
            bookings[existingIndex] = {
                eventId,
                betType,
                odd: parseFloat(odd),
                event
            };
        }
    } else {
        // Aggiungi nuovo
        bookings.push({
            eventId,
            betType,
            odd: parseFloat(odd),
            event
        });
    }
    
    updateBookingPanel();
    renderEvents(getFilteredEvents());
}

// Aggiorna pannello prenotazioni
function updateBookingPanel() {
    const container = document.getElementById('booking-items');
    const summary = document.getElementById('booking-summary');
    
    if (bookings.length === 0) {
        summary.innerHTML = '<p class="empty-message">Nessuna prenotazione selezionata</p>';
        container.innerHTML = '';
        document.getElementById('total-events').textContent = '0';
        document.getElementById('total-odds').textContent = '0.00';
        updatePotentialWin();
        return;
    }
    
    summary.innerHTML = '';
    
    container.innerHTML = bookings.map(booking => {
        const betTypeLabel = booking.betType === '1' ? booking.event.teams[0] :
                             booking.betType === '2' ? booking.event.teams[1] : 'Pareggio';
        
        return `
            <div class="booking-item">
                <div class="booking-item-header">
                    <span class="booking-item-sport">${booking.event.sportIcon} ${booking.event.sport.toUpperCase()}</span>
                    <button class="remove-booking" onclick="removeBooking('${booking.eventId}')">✕</button>
                </div>
                <div class="booking-item-teams">
                    ${booking.event.teams[0]} vs ${booking.event.teams[1]}
                </div>
                <div class="booking-item-bet">
                    <span class="bet-type">${betTypeLabel}</span>
                    <span class="bet-odd">${booking.odd.toFixed(2)}</span>
                </div>
            </div>
        `;
    }).join('');
    
    const totalOdds = bookings.reduce((acc, b) => acc * b.odd, 1);
    document.getElementById('total-events').textContent = bookings.length;
    document.getElementById('total-odds').textContent = totalOdds.toFixed(2);
    
    updatePotentialWin();
}

function removeBooking(eventId) {
    bookings = bookings.filter(b => b.eventId !== eventId);
    updateBookingPanel();
    renderEvents(getFilteredEvents());
}

function clearAllBookings() {
    bookings = [];
    updateBookingPanel();
    renderEvents(getFilteredEvents());
}

function updatePotentialWin() {
    const amount = parseFloat(document.getElementById('bet-amount').value) || 0;
    const totalOdds = bookings.reduce((acc, b) => acc * b.odd, 1);
    const potentialWin = amount * totalOdds;
    document.getElementById('potential-win').textContent = `€${potentialWin.toFixed(2)}`;
}

// Conferma prenotazione
function confirmBooking() {
    if (bookings.length === 0) {
        showNotification('Aggiungi almeno un evento alla prenotazione', 'error');
        return;
    }
    
    const amount = parseFloat(document.getElementById('bet-amount').value) || 0;
    
    if (amount <= 0) {
        showNotification('Inserisci un importo valido', 'error');
        return;
    }
    
    if (amount > balance) {
        showNotification('Saldo insufficiente', 'error');
        return;
    }
    
    balance -= amount;
    document.getElementById('balance').textContent = balance.toFixed(2);
    
    const activeBookings = parseInt(document.getElementById('active-bookings').textContent) + 1;
    document.getElementById('active-bookings').textContent = activeBookings;
    
    showNotification(`Prenotazione confermata! ${bookings.length} eventi per €${amount.toFixed(2)}`, 'success');
    
    clearAllBookings();
    document.getElementById('bet-amount').value = '10';
}

// Notifiche
function showNotification(message, type = 'info') {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = `notification ${type} show`;
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Filtri
function getFilteredEvents() {
    let filtered = allEvents;
    
    // Filtro sport
    if (currentFilter !== 'all') {
        filtered = filtered.filter(e => e.sport === currentFilter);
    }
    
    // Filtro tempo
    const timeFilter = document.getElementById('time-filter').value;
    if (timeFilter === 'live') {
        filtered = filtered.filter(e => e.isLive);
    } else if (timeFilter === 'today') {
        const today = new Date().toDateString();
        filtered = filtered.filter(e => e.time.toDateString() === today);
    } else if (timeFilter === 'tomorrow') {
        const tomorrow = new Date(Date.now() + 24 * 3600000).toDateString();
        filtered = filtered.filter(e => e.time.toDateString() === tomorrow);
    } else if (timeFilter === 'week') {
        const weekFromNow = Date.now() + 7 * 24 * 3600000;
        filtered = filtered.filter(e => e.time.getTime() <= weekFromNow);
    }
    
    // Filtro ricerca
    const searchTerm = document.getElementById('search').value.toLowerCase();
    if (searchTerm) {
        filtered = filtered.filter(e => 
            e.teams[0].toLowerCase().includes(searchTerm) ||
            e.teams[1].toLowerCase().includes(searchTerm) ||
            e.tournament.toLowerCase().includes(searchTerm) ||
            e.sport.toLowerCase().includes(searchTerm)
        );
    }
    
    return filtered;
}

function updateCounts() {
    const counts = {
        all: allEvents.length,
        calcio: 0,
        basket: 0,
        tennis: 0,
        pallavolo: 0,
        rugby: 0
    };
    
    allEvents.forEach(event => {
        counts[event.sport]++;
    });
    
    Object.keys(counts).forEach(sport => {
        const element = document.getElementById(`count-${sport}`);
        if (element) {
            element.textContent = counts[sport];
        }
    });
    
    // Aggiorna statistiche
    const today = new Date().toDateString();
    const eventsToday = allEvents.filter(e => e.time.toDateString() === today).length;
    const liveEvents = allEvents.filter(e => e.isLive).length;
    
    document.getElementById('events-today').textContent = eventsToday;
    document.getElementById('live-events').textContent = liveEvents;
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    // Genera eventi
    allEvents = generateEvents(40);
    renderEvents(allEvents);
    updateCounts();
    
    // Filtri sport
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.sport;
            renderEvents(getFilteredEvents());
        });
    });
    
    // Filtro tempo
    document.getElementById('time-filter').addEventListener('change', () => {
        renderEvents(getFilteredEvents());
    });
    
    // Ricerca
    document.getElementById('search').addEventListener('input', () => {
        renderEvents(getFilteredEvents());
    });
    
    // Importo scommessa
    document.getElementById('bet-amount').addEventListener('input', updatePotentialWin);
    
    // Pulsanti prenotazione
    document.getElementById('confirm-booking').addEventListener('click', confirmBooking);
    document.getElementById('clear-booking').addEventListener('click', clearAllBookings);
    
    // Aggiorna eventi live ogni 5 secondi
    setInterval(() => {
        allEvents.forEach(event => {
            if (event.isLive && Math.random() > 0.7) {
                const team = Math.random() > 0.5 ? 0 : 1;
                event.score[team]++;
            }
        });
        renderEvents(getFilteredEvents());
    }, 5000);
    
    // Genera nuovi eventi casuali ogni 30 secondi
    setInterval(() => {
        const newEvents = generateEvents(2);
        allEvents = [...newEvents, ...allEvents];
        updateCounts();
        if (currentFilter === 'all' || newEvents.some(e => e.sport === currentFilter)) {
            renderEvents(getFilteredEvents());
        }
    }, 30000);
});

// Rendi funzioni globali
window.addBooking = addBooking;
window.removeBooking = removeBooking;
