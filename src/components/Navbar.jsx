import { NavLink } from 'react-router-dom';

export default function Navbar() {
  const linkStyle = ({ isActive }) => ({
    color: isActive ? '#fff' : '#9ca3af',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: '500',
    padding: '6px 12px',
    borderRadius: '6px',
    background: isActive ? 'rgba(255,255,255,0.1)' : 'transparent',
    transition: 'color 0.15s, background 0.15s',
  });

  return (
    <nav style={{
      background: '#111827',
      padding: '0 32px',
      height: '56px',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      borderBottom: '1px solid rgba(255,255,255,0.08)',
      width: '100%',
    }}>
      <NavLink to="/" style={{ color: '#fff', fontWeight: '700', textDecoration: 'none', fontSize: '15px', marginRight: '16px' }}>
        SpaceX Explorer
      </NavLink>
      <NavLink to="/search" style={linkStyle}>Misje</NavLink>
      <NavLink to="/collection" style={linkStyle}>Kolekcja</NavLink>
    </nav>
  );
}