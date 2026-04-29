import { useParams, Link } from 'react-router-dom';
import { useLaunchDetails } from '../hooks/useLaunchDetails';
import TagInput from '../components/TagInput';

export default function DetailsPage() {
  const { id } = useParams();
  const { data, isLoading, isError } = useLaunchDetails(id);

  if (isLoading) return <p>Ladowanie...</p>;
  if (isError) return <p>Blad pobierania danych</p>;
  if (!data) return <p>Nie znaleziono misji</p>;

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <Link to="/search">← Wróć do listy</Link>

      <h1>{data.name}</h1>
      <p>📅 Data: {new Date(data.date_utc).toLocaleDateString('pl-PL')}</p>
      <p>🚀 Status: {data.success ? '✅ Sukces' : '❌ Porażka'}</p>
      <p>🔢 Numer lotu: {data.flight_number}</p>

      {data.details && <p>📝 {data.details}</p>}

      {data.links?.webcast && (
        <a href={data.links.webcast} target="_blank" rel="noreferrer">
          📺 Zobacz webcast
        </a>
      )}

      {data.links?.wikipedia && (
        <p>
          <a href={data.links.wikipedia} target="_blank" rel="noreferrer">
            📖 Wikipedia
          </a>
        </p>
      )}

      <h3>🏷️ Tagi</h3>
      <TagInput launchId={id} />
    </div>
  );
}