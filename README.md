# Prenotatore Eventi

Sistema di prenotazione eventi con interfaccia moderna in bianco e blu.

## Caratteristiche

- **Visualizzazione Eventi**: Feed di eventi con dati casuali generati dinamicamente
- **Sistema di Prenotazione**: Form completo per prenotare biglietti
- **Gestione Prenotazioni**: Visualizza tutte le tue prenotazioni
- **Statistiche**: Dashboard con statistiche in tempo reale
- **Ricerca e Filtri**: Cerca eventi per nome/luogo e filtra per categoria
- **Design Moderno**: Interfaccia pulita con colori bianco e blu

## Funzionalità

### Eventi
- Generazione automatica di eventi casuali (15-30 eventi iniziali)
- Categorie: Concerti, Teatro, Sport, Conferenze, Mostre
- Posti disponibili e prezzo per ogni evento
- Aggiornamento automatico ogni 5 minuti con nuovi eventi casuali

### Prenotazioni
- Form di prenotazione con validazione
- Selezione quantità biglietti
- Calcolo automatico del totale
- Salvataggio persistente nel browser (localStorage)

### Statistiche
- Eventi totali disponibili
- Prenotazioni totali effettuate
- Posti disponibili complessivi
- Eventi esauriti

## Utilizzo

1. Apri `index.html` nel browser
2. Naviga tra gli eventi disponibili
3. Clicca su "Prenota Ora" per prenotare un evento
3. Compila il form di prenotazione
4. Visualizza le tue prenotazioni nella sezione dedicata
5. Controlla le statistiche in tempo reale

## Tecnologie

- HTML5
- CSS3 (con variabili CSS e design responsive)
- JavaScript Vanilla (ES6+)
- LocalStorage per persistenza dati

## Design

Il sito utilizza una palette di colori bianco e blu:
- **Blu primario**: #0066cc
- **Blu scuro**: #004499
- **Blu chiaro**: #e6f2ff
- **Bianco**: #ffffff

## Note

- I dati vengono salvati nel localStorage del browser
- Gli eventi vengono generati casualmente all'avvio
- Nuovi eventi vengono aggiunti automaticamente ogni 5 minuti
- Gli eventi passati vengono rimossi automaticamente dopo 7 giorni
