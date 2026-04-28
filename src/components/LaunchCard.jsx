import { Link } from 'react-router-dom';
import { useCollection } from '../hooks/useCollection';

export default function LaunchCard({ launch }) {
  const { addToCollection, removeFromCollection, isInCollection } = useCollection();
  const saved = isInCollection(launch.id);

  return (
    <div style={{
      border: '1px solid #ccc',
      borderRadius: '8px',
      padding: '16px',
      margin: '8px 0',
    }}>
      <h2>{launch.name}</h2>
      <p>📅 {new Date(launch.date_utc).toLocaleDateString('pl-PL')}</p>
      <p>{launch.success ? '✅ Sukces' : '❌ Porażka'}</p>

      <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
        <Link to={`/item/${launch.id}`}>Zobacz szczegóły →</Link>

        <button
          onClick={() => saved ? removeFromCollection(launch.id) : addToCollection(launch)}
          style={{
            background: saved ? '#e74c3c' : '#2ecc71',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            padding: '4px 12px',
            cursor: 'pointer',
          }}
        >
          {saved ? '💔 Usuń z kolekcji' : '❤️ Dodaj do kolekcji'}
        </button>
      </div>
    </div>
  );
}