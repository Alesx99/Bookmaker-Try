// Generatore di eventi casuali
const eventTypes = [
  'Conferenza', 'Workshop', 'Seminario', 'Concert', 'Teatro', 
  'Sport', 'Mostra', 'Festival', 'Networking', 'Formazione'
];

const eventNames = [
  'Innovazione Digitale 2024', 'Workshop di Programmazione', 'Conferenza sul Futuro',
  'Festival della Musica', 'Mostra d\'Arte Contemporanea', 'Seminario di Marketing',
  'Evento di Networking', 'Formazione Avanzata', 'Concert Rock', 'Teatro Classico',
  'Maratona Urbana', 'Expo Tecnologico', 'Conferenza Medica', 'Workshop Creativo',
  'Festival del Cinema', 'Evento Sportivo', 'Seminario Finanziario', 'Concert Jazz',
  'Mostra Fotografica', 'Workshop di Design'
];

const locations = [
  'Milano', 'Roma', 'Torino', 'Firenze', 'Napoli', 'Bologna', 'Venezia',
  'Genova', 'Palermo', 'Bari', 'Verona', 'Padova', 'Trieste', 'Brescia'
];

const descriptions = [
  'Un evento imperdibile per professionisti del settore',
  'Scopri le ultime tendenze e innovazioni',
  'Un\'esperienza unica con esperti internazionali',
  'Networking e apprendimento in un ambiente stimolante',
  'Un\'opportunità per crescere professionalmente',
  'Incontra i migliori professionisti del settore',
  'Un evento formativo di alto livello',
  'Esplora nuove possibilità e opportunità'
];

// Funzione per generare un numero casuale tra min e max
const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// Funzione per generare una data casuale nei prossimi 60 giorni
const randomDate = () => {
  const today = new Date();
  const daysAhead = randomInt(1, 60);
  const date = new Date(today);
  date.setDate(date.getDate() + daysAhead);
  date.setHours(randomInt(9, 20), randomInt(0, 59), 0, 0);
  return date;
};

// Funzione per formattare la data
const formatDate = (date) => {
  return date.toLocaleDateString('it-IT', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

// Genera eventi casuali
export const generateRandomEvents = (count = 20) => {
  const events = [];
  for (let i = 0; i < count; i++) {
    const date = randomDate();
    const maxCapacity = randomInt(50, 500);
    const booked = randomInt(5, maxCapacity - 10);
    const price = randomInt(10, 200);
    
    events.push({
      id: i + 1,
      name: eventNames[randomInt(0, eventNames.length - 1)],
      type: eventTypes[randomInt(0, eventTypes.length - 1)],
      description: descriptions[randomInt(0, descriptions.length - 1)],
      location: locations[randomInt(0, locations.length - 1)],
      date: date,
      formattedDate: formatDate(date),
      maxCapacity: maxCapacity,
      booked: booked,
      available: maxCapacity - booked,
      price: price,
      organizer: `Organizzatore ${randomInt(1, 50)}`,
      image: `https://picsum.photos/400/300?random=${i + 1}`
    });
  }
  return events.sort((a, b) => a.date - b.date);
};

// Genera statistiche casuali
export const generateStats = () => {
  return {
    totalEvents: randomInt(150, 500),
    totalBookings: randomInt(5000, 25000),
    activeUsers: randomInt(200, 1500),
    revenue: randomInt(50000, 500000),
    upcomingEvents: randomInt(20, 80),
    completedEvents: randomInt(100, 400)
  };
};
