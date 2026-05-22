import { Link } from 'react-router-dom';
import { useCollection } from '../hooks/useCollection';
import { useTags } from '../hooks/useTags';
import TagBadge from './TagBadge';

export default function LaunchCard({ launch }) {
  const { addToCollection, removeFromCollection, isInCollection } = useCollection();
  const { getTagsForLaunch } = useTags();
  const saved = isInCollection(launch.id);
  const tags = getTagsForLaunch(launch.id);

  const isSuccess = launch.success === true;
  const isFailure = launch.success === false;

  const statusStyle = {
    display: 'inline-block',
    padding: '2px 10px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: '600',
    background: isSuccess ? '#d1fae5' : isFailure ? '#fee2e2' : '#f3f4f6',
    color: isSuccess ? '#065f46' : isFailure ? '#991b1b' : '#6b7280',
  };

  return (
    <div style={{
      border: '1px solid #e5e7eb',
      borderRadius: '12px',
      padding: '20px',
      margin: '8px 0',
      background: '#fff',
      boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
      transition: 'box-shadow 0.2s, transform 0.2s',
    }}
      onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.06)'; e.currentTarget.style.transform = 'translateY(0)'; }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', marginBottom: '10px' }}>
        <h2 style={{ margin: 0, fontSize: '16px', fontWeight: '600', color: '#111827' }}>{launch.name}</h2>
        <span style={statusStyle}>
          {isSuccess ? 'Sukces' : isFailure ? 'Porażka' : 'Nieznany'}
        </span>
      </div>

      <p style={{ margin: '0 0 10px', fontSize: '13px', color: '#6b7280' }}>
        {new Date(launch.date_utc).toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' })}
      </p>

      {tags.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginBottom: '12px' }}>
          {tags.map((tag) => (
            <TagBadge key={tag} tag={tag} />
          ))}
        </div>
      )}

      <div style={{ display: 'flex', gap: '8px' }}>
        <Link
          to={`/item/${launch.id}`}
          style={{
            flex: 1,
            textAlign: 'center',
            padding: '8px 12px',
            border: '1px solid #e5e7eb',
            borderRadius: '8px',
            color: '#374151',
            textDecoration: 'none',
            fontSize: '13px',
            fontWeight: '500',
          }}
        >
          Szczegóły
        </Link>

        <button
          onClick={() => saved ? removeFromCollection(launch.id) : addToCollection(launch)}
          style={{
            padding: '8px 16px',
            background: saved ? '#fee2e2' : '#eff6ff',
            color: saved ? '#b91c1c' : '#1d4ed8',
            border: `1px solid ${saved ? '#fca5a5' : '#bfdbfe'}`,
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '13px',
            fontWeight: '500',
          }}
        >
          {saved ? 'Usuń' : 'Zapisz'}
        </button>
      </div>
    </div>
  );
}