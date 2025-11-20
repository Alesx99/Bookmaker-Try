import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1>EventBooker</h1>
        </div>
        <nav className="nav">
          <a href="#events">Eventi</a>
          <a href="#dashboard">Dashboard</a>
          <a href="#bookings">Le Mie Prenotazioni</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
