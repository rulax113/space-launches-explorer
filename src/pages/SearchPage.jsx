import { useState } from 'react';
import { useLaunches } from '../hooks/useLaunches';
import LaunchCard from '../components/LaunchCard';

export default function SearchPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [query, setQuery] = useState('');

  const { data, isLoading, isError } = useLaunches(query);

  function handleSubmit(e) {
    e.preventDefault();
    setQuery(searchTerm);
  }

  if (isLoading) return <p>Ladowanie...</p>;
  if (isError) return <p>Blad pobierania danych</p>;

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h1>Wyszukaj misje SpaceX</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="np. Falcon 9"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: '8px', marginRight: '8px', width: '300px' }}
        />
        <button type="submit" style={{ padding: '8px 16px' }}>
          Szukaj
        </button>
      </form>

      {data && data.length === 0 && <p>Brak wynikow dla "{query}"</p>}

      <div>
        {data && data.map((launch) => (
          <LaunchCard key={launch.id} launch={launch} />
        ))}
      </div>
    </div>
  );
}