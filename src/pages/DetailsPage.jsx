import { useParams, Link } from 'react-router-dom';
import { useLaunchDetails } from '../hooks/useLaunchDetails';
import { useCollection } from '../hooks/useCollection';
import TagInput from '../components/TagInput';

export default function DetailsPage() {
  const { id } = useParams();
  const { data, isLoading, isError } = useLaunchDetails(id);
  const { addToCollection, removeFromCollection, isInCollection } = useCollection();

  if (isLoading) return <p style={{ padding: '20px' }}>Ładowanie...</p>;
  if (isError) return <p style={{ padding: '20px', color: '#b91c1c' }}>Błąd pobierania danych.</p>;
  if (!data) return <p style={{ padding: '20px' }}>Nie znaleziono misji.</p>;

  const saved = isInCollection(data.id);
  const isSuccess = data.success === true;
  const isFailure = data.success === false;

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <Link to="/search" style={{ color: '#1d4ed8', fontSize: '14px' }}>← Wróć do listy</Link>

      <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#111827', margin: '16px 0 8px' }}>
        {data.name}
      </h1>

      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '20px' }}>
        <span style={{
          padding: '3px 12px',
          borderRadius: '12px',
          fontSize: '13px',
          fontWeight: '600',
          background: isSuccess ? '#d1fae5' : isFailure ? '#fee2e2' : '#f3f4f6',
          color: isSuccess ? '#065f46' : isFailure ? '#991b1b' : '#6b7280',
        }}>
          {isSuccess ? 'Sukces' : isFailure ? 'Porażka' : 'Nieznany'}
        </span>
        <span style={{ fontSize: '13px', color: '#6b7280', alignSelf: 'center' }}>
          {new Date(data.date_utc).toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' })}
        </span>
        <span style={{ fontSize: '13px', color: '#6b7280', alignSelf: 'center' }}>
          Lot nr {data.flight_number}
        </span>
      </div>

      {data.details && (
        <p style={{ fontSize: '14px', color: '#374151', lineHeight: '1.7', marginBottom: '20px' }}>
          {data.details}
        </p>
      )}

      {(data.links?.webcast || data.links?.wikipedia) && (
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
          {data.links.webcast && (
            <a href={data.links.webcast} target="_blank" rel="noreferrer" style={{
              padding: '8px 14px',
              border: '1px solid #d1d5db',
              borderRadius: '8px',
              color: '#374151',
              fontSize: '13px',
              textDecoration: 'none',
            }}>
              Webcast
            </a>
          )}
          {data.links.wikipedia && (
            <a href={data.links.wikipedia} target="_blank" rel="noreferrer" style={{
              padding: '8px 14px',
              border: '1px solid #d1d5db',
              borderRadius: '8px',
              color: '#374151',
              fontSize: '13px',
              textDecoration: 'none',
            }}>
              Wikipedia
            </a>
          )}
        </div>
      )}

      <div style={{
        border: '1px solid #e5e7eb',
        borderRadius: '10px',
        padding: '16px',
        marginBottom: '16px',
      }}>
        <h3 style={{ fontSize: '13px', fontWeight: '600', color: '#6b7280', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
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