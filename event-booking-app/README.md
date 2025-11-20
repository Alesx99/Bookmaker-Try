# EventBooker - Sistema di Prenotazione Eventi

Un'applicazione web moderna per la prenotazione di eventi con interfaccia bianca e blu.

## Caratteristiche

- 📅 **Lista Eventi**: Visualizza tutti gli eventi disponibili con filtri e ricerca
- 🎫 **Sistema di Prenotazione**: Prenota biglietti per gli eventi con form completo
- 📊 **Dashboard**: Visualizza statistiche e le tue prenotazioni
- 🎨 **Design Moderno**: Interfaccia pulita con tema bianco e blu
- 📱 **Responsive**: Ottimizzato per desktop e mobile

## Funzionalità

### Eventi
- Lista eventi con immagini casuali
- Filtri per tipo di evento
- Ricerca per nome o località
- Visualizzazione disponibilità e prezzo
- Barra di progresso per posti prenotati

### Prenotazione
- Selezione numero di biglietti
- Form di prenotazione completo
- Calcolo automatico del totale
- Validazione disponibilità

### Dashboard
- Statistiche casuali (eventi totali, prenotazioni, utenti, ricavi)
- Lista delle tue prenotazioni
- Aggiornamento in tempo reale

## Installazione

```bash
npm install
```

## Avvio

```bash
npm run dev
```

L'applicazione sarà disponibile su `http://localhost:5173`

## Build per Produzione

```bash
npm run build
```

## Tecnologie Utilizzate

- React 19
- Vite
- CSS3 (design personalizzato bianco e blu)

## Note

- Gli eventi sono generati casualmente al caricamento della pagina
- Le statistiche sono numeri casuali generati dinamicamente
- Le immagini degli eventi provengono da Picsum Photos
- I dati vengono mantenuti solo in memoria (non persistono al refresh)
