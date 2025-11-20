# 🎯 Prenotatore Sportivo - Sistema di Prenotazione Eventi

Sistema web completo per la gestione e prenotazione di eventi sportivi, ispirato a prenotatore.betaland.it con interfaccia moderna in bianco e blu.

## 🌟 Caratteristiche Principali

### Funzionalità Core
- **Dashboard Eventi Live**: Visualizzazione in tempo reale di eventi sportivi
- **Sistema di Prenotazione**: Gestione completa delle prenotazioni con calcolo automatico delle quote
- **Filtri Avanzati**: Filtraggio per sport, orario e ricerca testuale
- **Aggiornamenti Live**: Punteggi che si aggiornano automaticamente ogni 5 secondi
- **Generazione Eventi Casuali**: Nuovi eventi generati ogni 30 secondi

### Sport Supportati
- ⚽ **Calcio** - Serie A, Champions League, Europa League
- 🏀 **Basket** - NBA, Euroleague, Serie A
- 🎾 **Tennis** - ATP/WTA Masters, Grand Slam
- 🏐 **Pallavolo** - SuperLega, Champions League
- 🏉 **Rugby** - Six Nations, Top 14

### Design
- **Interfaccia Bianca e Blu**: Design moderno con gradiente blu primario
- **Responsive**: Ottimizzato per desktop, tablet e mobile
- **Animazioni Fluide**: Transizioni e hover effects professionali
- **UX Intuitiva**: Navigazione semplice e chiara

## 🚀 Come Utilizzare

### Installazione
1. Clona o scarica il progetto
2. Apri il file `index.html` in un browser moderno

### Utilizzo Rapido
```bash
# Opzione 1: Apri direttamente il file
open index.html

# Opzione 2: Avvia un server locale
python3 -m http.server 8080
# Apri http://localhost:8080
```

## 📁 Struttura del Progetto

```
/workspace/
├── index.html      # Struttura HTML principale
├── styles.css      # Stili CSS con tema bianco/blu
├── app.js          # Logica JavaScript e generazione eventi
└── README.md       # Documentazione
```

## 🎮 Funzionalità Implementate

### 1. Dashboard Eventi
- Visualizzazione card eventi con informazioni complete
- Quote aggiornate in tempo reale
- Indicatori LIVE per eventi in corso
- Punteggi dinamici

### 2. Sistema di Prenotazione
- Selezione multipla eventi
- Calcolo automatico quota totale
- Vincita potenziale in tempo reale
- Gestione saldo utente (iniziale: €1000)

### 3. Filtri e Ricerca
- Filtro per sport con contatori
- Filtro temporale (Live, Oggi, Domani, Settimana)
- Ricerca testuale su squadre/tornei
- Aggiornamento dinamico risultati

### 4. Statistiche
- Eventi oggi
- Prenotazioni attive
- Eventi live
- Contatori per sport

## 🎨 Palette Colori

```css
Blu Primario:    #1e40af
Blu Secondario:  #3b82f6
Blu Chiaro:      #dbeafe
Bianco:          #ffffff
Grigio Chiaro:   #f8fafc
```

## 🔄 Aggiornamenti Automatici

- **Punteggi Live**: Aggiornamento ogni 5 secondi
- **Nuovi Eventi**: 2 nuovi eventi ogni 30 secondi
- **Dati Casuali**: Squadre, quote e orari generati randomicamente

## 📊 Dati Generati

### Eventi
- 40+ eventi iniziali
- Mix di sport diversi
- Quote realistiche (1.20 - 5.50)
- Orari distribuiti su 7 giorni

### Team Database
- 20+ squadre per calcio
- 18+ team per basket
- 20+ giocatori per tennis
- Database completo per tutti gli sport

## 🛠️ Tecnologie Utilizzate

- **HTML5**: Struttura semantica
- **CSS3**: Grid, Flexbox, Animazioni
- **JavaScript ES6+**: Vanilla JS puro, no framework
- **Responsive Design**: Mobile-first approach

## 💡 Caratteristiche Tecniche

### Performance
- Rendering ottimizzato
- Event delegation
- DOM manipulation efficiente
- No dipendenze esterne

### Accessibilità
- Colori ad alto contrasto
- Button states chiari
- Feedback visuale immediato
- Notifiche informative

## 🎯 Casi d'Uso

1. **Visualizzare Eventi Live**: Filtro "Live Ora" per eventi in corso
2. **Creare Prenotazione**: Seleziona quote, inserisci importo, conferma
3. **Filtrare per Sport**: Click sui pulsanti laterali sport
4. **Cercare Squadra**: Usa la barra di ricerca
5. **Monitorare Vincita**: Il pannello calcola automaticamente la vincita potenziale

## 🔐 Sicurezza

- Input validation
- XSS prevention
- Safe DOM manipulation
- No eval() o innerHTML pericoloso

## 📱 Responsive Breakpoints

- Desktop: 1200px+
- Tablet: 768px - 1199px
- Mobile: < 768px

## 🐛 Note

- I dati sono completamente casuali e generati client-side
- Non ci sono chiamate API esterne
- Il saldo è simulato localmente
- Le quote sono generate randomicamente

## 🚀 Possibili Estensioni Future

- Backend con database reale
- API per eventi sportivi live
- Sistema di autenticazione
- Storico prenotazioni
- Pagamenti integrati
- Multi-lingua
- Statistiche avanzate
- Export PDF prenotazioni

## 📄 Licenza

Progetto demo educativo - Uso libero

## 👨‍💻 Sviluppo

Creato come sistema di prenotazione sportiva ispirato a piattaforme professionali.
Design moderno con focus su UX e performance.