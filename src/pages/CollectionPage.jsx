import { useCollection } from '../hooks/useCollection';
import { Link } from 'react-router-dom';
import LaunchCard from '../components/LaunchCard';

export default function CollectionPage() {
  const { collection } = useCollection();

  if (collection.length === 0) {
    return (
      <div style={{ width: '100%', maxWidth: '1100px', margin: '0 auto', padding: '32px 24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '700', color: '#f1f5f9', marginBottom: '12px' }}>
          Moja kolekcja
        </h1>
        <p style={{ color: '#64748b' }}>
          Nie masz jeszcze żadnych zapisanych misji.{' '}
          <Link to="/search" style={{ color: '#60a5fa' }}>Wyszukaj misje →</Link>
        </p>
      </div>
    );
  }

  return (
    <div style={{ width: '100%', maxWidth: '1100px', margin: '0 auto', padding: '32px 24px' }}>
      <h1 style={{ fontSize: '24px', fontWeight: '700', color: '#f1f5f9', marginBottom: '8px' }}>
        Moja kolekcja
      </h1>
      <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '24px' }}>
        {collection.length} {collection.length === 1 ? 'zapisana misja' : 'zapisanych misji'}
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '16px',
      }}>
        {collection.map((launch) => (
          <LaunchCard key={launch.id} launch={launch} />
        ))}
      </div>
    </div>
  );
}