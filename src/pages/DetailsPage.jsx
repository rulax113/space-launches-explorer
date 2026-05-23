import { useParams, Link } from 'react-router-dom';
import { useLaunchDetails } from '../hooks/useLaunchDetails';
import { useCollection } from '../hooks/useCollection';
import TagInput from '../components/TagInput';

export default function DetailsPage() {
  const { id } = useParams();
  const { data, isLoading, isError } = useLaunchDetails(id);
  const { addToCollection, removeFromCollection, isInCollection } = useCollection();

  if (isLoading) return <p style={{ padding: '20px', color: '#94a3b8' }}>Ładowanie...</p>;
  if (isError) return <p style={{ padding: '20px', color: '#b91c1c' }}>Błąd pobierania danych.</p>;
  if (!data) return <p style={{ padding: '20px' }}>Nie znaleziono misji.</p>;

  const saved = isInCollection(data.id);
  const isSuccess = data.success === true;
  const isFailure = data.success === false || data.success === null;

  const linkStyle = {
    padding: '8px 14px',
    border: '1px solid #334155',
    borderRadius: '8px',
    color: '#f1f5f9',
    fontSize: '13px',
    textDecoration: 'none',
    background: '#1e293b',
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '32px 24px' }}>
      <Link to="/search" style={{ color: '#60a5fa', fontSize: '14px', textDecoration: 'none' }}>
        ← Wróć do listy
      </Link>

      <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#f1f5f9', margin: '16px 0 8px' }}>
        {data.name}
      </h1>

      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '24px' }}>
        <span style={{
          padding: '3px 12px',
          borderRadius: '12px',
          fontSize: '13px',
          fontWeight: '600',
          background: isSuccess ? '#d1fae5' : '#fee2e2',
          color: isSuccess ? '#065f46' : '#991b1b',
        }}>
          {isSuccess ? 'Sukces' : 'Porażka'}
        </span>
        <span style={{ fontSize: '13px', color: '#94a3b8', alignSelf: 'center' }}>
          {new Date(data.date_utc).toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' })}
        </span>
        <span style={{ fontSize: '13px', color: '#94a3b8', alignSelf: 'center' }}>
          Lot nr {data.flight_number}
        </span>
      </div>

      {data.details && (
        <p style={{ fontSize: '14px', color: '#94a3b8', lineHeight: '1.7', marginBottom: '24px' }}>
          {data.details}
        </p>
      )}

      {(data.links?.webcast || data.links?.wikipedia) && (
        <div style={{ display: 'flex', gap: '10px', marginBottom: '24px', flexWrap: 'wrap' }}>
          {data.links.webcast && (
            <a href={data.links.webcast} target="_blank" rel="noreferrer" style={linkStyle}>
              Webcast
            </a>
          )}
          {data.links.wikipedia && (
            <a href={data.links.wikipedia} target="_blank" rel="noreferrer" style={linkStyle}>
              Wikipedia
            </a>
          )}
        </div>
      )}

      <div style={{
        border: '1px solid #1e293b',
        borderRadius: '10px',
        padding: '16px',
        marginBottom: '16px',
        background: '#0f172a',
      }}>
        <h3 style={{ fontSize: '13px', fontWeight: '600', color: '#64748b', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Tagi
        </h3>
        <TagInput launchId={id} />
      </div>

      <button
        onClick={() => saved ? removeFromCollection(data.id) : addToCollection(data)}
        style={{
          width: '100%',
          padding: '10px',
          background: saved ? '#fee2e2' : '#eff6ff',
          color: saved ? '#b91c1c' : '#1d4ed8',
          border: `1px solid ${saved ? '#fca5a5' : '#bfdbfe'}`,
          borderRadius: '8px',
          cursor: 'pointer',
          fontSize: '14px',
          fontWeight: '600',
        }}
      >
        {saved ? 'Usuń z kolekcji' : 'Dodaj do kolekcji'}
      </button>
    </div>
  );
}