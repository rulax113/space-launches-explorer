import { useCollection } from '../hooks/useCollection';
import { Link } from 'react-router-dom';

export default function CollectionPage() {
  const { collection, removeFromCollection } = useCollection();

  if (collection.length === 0) {
    return (
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
        <h1>Moja kolekcja</h1>
        <p>Nie masz jeszcze żadnych zapisanych misji. <Link to="/search">Wyszukaj misje →</Link></p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h1>Moja kolekcja ({collection.length})</h1>

      {collection.map((launch) => (
        <div key={launch.id} style={{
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
              onClick={() => removeFromCollection(launch.id)}
              style={{
                background: '#e74c3c',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                padding: '4px 12px',
                cursor: 'pointer',
              }}
            >
              💔 Usuń z kolekcji
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}