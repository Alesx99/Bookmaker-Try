# Sistema di Prenotazione Eventi

Questo progetto contiene un'applicazione web completa per la prenotazione di eventi, sviluppata con React e Vite.

## Struttura del Progetto

```
/workspace/
├── event-booking-app/          # Applicazione React principale
│   ├── src/
│   │   ├── components/         # Componenti React
│   │   │   ├── Header.jsx     # Header con navigazione
│   │   │   ├── EventList.jsx   # Lista eventi con filtri
│   │   │   ├── EventCard.jsx   # Card singolo evento
│   │   │   ├── BookingModal.jsx # Modale prenotazione
│   │   │   └── Dashboard.jsx   # Dashboard con statistiche
│   │   ├── data/
│   │   │   └── events.js       # Generatore eventi casuali
│   │   └── App.jsx             # Componente principale
│   └── package.json
└── README.md                   # Questo file
```

## Funzionalità Implementate

### 1. Lista Eventi
- Visualizzazione griglia di eventi con immagini casuali
- Filtri per tipo di evento (Conferenza, Workshop, Concert, etc.)
- Ricerca per nome evento o località
- Barra di progresso per visualizzare posti prenotati/disponibili
- Design responsive

### 2. Sistema di Prenotazione
- Modale di prenotazione con form completo
- Selezione numero biglietti (con controlli +/-)
- Validazione disponibilità posti
- Calcolo automatico del totale
- Form con nome, email e telefono

### 3. Dashboard
- Statistiche casuali:
  - Eventi totali
  - Prenotazioni totali
  - Utenti attivi
  - Ricavi totali
  - Prossimi eventi
  - Eventi completati
- Lista delle prenotazioni effettuate
- Aggiornamento in tempo reale

### 4. Design
- Interfaccia prevalentemente bianca e blu
- Gradienti blu per elementi principali
- Card con ombre e effetti hover
- Design moderno e pulito
- Completamente responsive

## Come Avviare

```bash
cd event-booking-app
npm install
npm run dev
```

L'applicazione sarà disponibile su `http://localhost:5173`

## Dati Casuali

L'applicazione genera automaticamente:
- 25 eventi casuali al caricamento
- Statistiche casuali per la dashboard
- Immagini casuali da Picsum Photos
- Numeri casuali per prenotazioni, capacità, prezzi

## Tecnologie

- **React 19**: Framework UI
- **Vite**: Build tool e dev server
- **CSS3**: Styling personalizzato (bianco e blu)

## Note

I dati sono mantenuti solo in memoria e non persistono al refresh della pagina. Per una versione di produzione, sarebbe necessario integrare un backend e un database.
