import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav style={{
      background: '#1a1a2e',
      padding: '12px 24px',
      display: 'flex',
      gap: '20px',
      alignItems: 'center',
    }}>
      <Link to="/" style={{ color: 'white', fontWeight: 'bold', textDecoration: 'none' }}>
        🚀 SpaceX Explorer
      </Link>
      <Link to="/search" style={{ color: '#ccc', textDecoration: 'none' }}>
        Wyszukaj
      </Link>
      <Link to="/collection" style={{ color: '#ccc', textDecoration: 'none' }}>
        Kolekcja
      </Link>
    </nav>
  );
}