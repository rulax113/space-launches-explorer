import { Link } from 'react-router-dom';

export default function LaunchCard({ launch }) {
  return (
    <div style={{
      border: '1px solid #ccc',
      borderRadius: '8px',
      padding: '16px',
      margin: '8px 0',
    }}>
      <h2>{launch.name}</h2>
      <p>📅 {new Date(launch.date_utc).toLocaleDateString('pl-PL')}</p>
      <p>{launch.success ? '✅ Sukces' : '❌ Porazka'}</p>
      <Link to={`/item/${launch.id}`}>Zobacz szczegoly →</Link>
    </div>
  );
}