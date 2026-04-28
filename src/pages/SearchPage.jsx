import { useState } from 'react';
import { useLaunches } from '../hooks/useLaunches';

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
    <div>
      <h1>Wyszukaj misje</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="np. Falcon 9"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button type="submit">Szukaj</button>
      </form>

      {data && data.length === 0 && <p>Brak wynikow</p>}

      <ul>
        {data &&
          data.map((launch) => (
            <li key={launch.id}>
              <strong>{launch.name}</strong> —{' '}
              {new Date(launch.date_utc).getFullYear()}
              {' — '}
              {launch.success ? 'Sukces' : 'Porazka'}
            </li>
          ))}
      </ul>
    </div>
  );
}