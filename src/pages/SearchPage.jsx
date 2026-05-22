import { useState } from 'react';
import { useLaunches } from '../hooks/useLaunches';
import { useFilters } from '../hooks/useFilters';
import { useTags } from '../hooks/useTags';
import LaunchCard from '../components/LaunchCard';
import FilterBar from '../components/FilterBar';

export default function SearchPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [query, setQuery] = useState('');

  const { data, isLoading, isError } = useLaunches(query);
  const { getTagsForLaunch } = useTags();
  const {
    filtered,
    successFilter, setSuccessFilter,
    yearFilter, setYearFilter,
    activeTag, setActiveTag,
    years,
  } = useFilters(data);

  const allTags = data
    ? [...new Set(data.flatMap((l) => getTagsForLaunch(l.id)))]
    : [];

  function handleSubmit(e) {
    e.preventDefault();
    setQuery(searchTerm);
  }

  function handleClear() {
    setSearchTerm('');
    setQuery('');
  }

  if (isLoading) return <p style={{ padding: '20px' }}>Ładowanie...</p>;
  if (isError) return <p style={{ padding: '20px', color: '#b91c1c' }}>Błąd pobierania danych.</p>;

  const results = filtered(getTagsForLaunch);

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h1 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '20px', color: '#111827' }}>
        Misje SpaceX
      </h1>

      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <input
            type="text"
            placeholder="Szukaj misji, np. Falcon 9..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '10px 36px 10px 12px',
              border: '1px solid #d1d5db',
              borderRadius: '8px',
              fontSize: '14px',
              outline: 'none',
              boxSizing: 'border-box',
            }}
          />
          {searchTerm && (
            <button
              type="button"
              onClick={handleClear}
              style={{
                position: 'absolute',
                right: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: '#9ca3af',
                fontSize: '18px',
                lineHeight: 1,
                padding: 0,
              }}
              aria-label="Wyczyść"
            >
              ×
            </button>
          )}
        </div>
        <button
          type="submit"
          style={{
            padding: '10px 20px',
            background: '#1d4ed8',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
          }}
        >
          Szukaj
        </button>
      </form>

      <FilterBar
        successFilter={successFilter} setSuccessFilter={setSuccessFilter}
        yearFilter={yearFilter} setYearFilter={setYearFilter}
        years={years}
      />

      {allTags.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
          <span style={{ fontSize: '13px', color: '#6b7280', alignSelf: 'center', marginRight: '4px' }}>
            Tagi:
          </span>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(activeTag === tag ? '' : tag)}
              style={{
                padding: '3px 10px',
                borderRadius: '999px',
                fontSize: '12px',
                fontWeight: '500',
                cursor: 'pointer',
                border: '1px solid',
                borderColor: activeTag === tag ? '#1d4ed8' : '#bfdbfe',
                background: activeTag === tag ? '#1d4ed8' : '#eff6ff',
                color: activeTag === tag ? '#fff' : '#1d4ed8',
                transition: 'all 0.15s',
              }}
            >
              {tag}
            </button>
          ))}
          {activeTag && (
            <button
              onClick={() => setActiveTag('')}
              style={{
                padding: '3px 10px',
                borderRadius: '999px',
                fontSize: '12px',
                fontWeight: '500',
                cursor: 'pointer',
                border: '1px solid #e5e7eb',
                background: 'transparent',
                color: '#6b7280',
              }}
            >
              Wyczyść
            </button>
          )}
        </div>
      )}

      {results.length === 0 && (
        <p style={{ color: '#6b7280', marginTop: '32px', textAlign: 'center' }}>
          Brak wyników dla podanych filtrów.
        </p>
      )}

      <div>
        {results.map((launch) => (
          <LaunchCard key={launch.id} launch={launch} />
        ))}
      </div>
    </div>
  );
}