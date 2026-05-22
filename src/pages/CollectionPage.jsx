import { useCollection } from '../hooks/useCollection';
import { Link } from 'react-router-dom';
import LaunchCard from '../components/LaunchCard';

export default function CollectionPage() {
  const { collection } = useCollection();

  if (collection.length === 0) {
    return (
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '700', color: '#111827', marginBottom: '12px' }}>
          Moja kolekcja
        </h1>
        <p style={{ color: '#6b7280' }}>
          Nie masz jeszcze żadnych zapisanych misji.{' '}
          <Link to="/search" style={{ color: '#1d4ed8' }}>Wyszukaj misje →</Link>
        </p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h1 style={{ fontSize: '24px', fontWeight: '700', color: '#111827', marginBottom: '20px' }}>
        Moja kolekcja ({collection.length})
      </h1>

      {collection.map((launch) => (
        <LaunchCard key={launch.id} launch={launch} />
      ))}
    </div>
  );
}