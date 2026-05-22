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

  const statusColors = isSuccess
    ? { bg: '#d1fae5', color: '#065f46', dot: '#10b981' }
    : isFailure
    ? { bg: '#fee2e2', color: '#991b1b', dot: '#ef4444' }
    : { bg: '#f1f5f9', color: '#64748b', dot: '#94a3b8' };

  const statusLabel = isSuccess ? 'Sukces' : isFailure ? 'Porażka' : 'Nieznany';
  const cardBorderTop = isSuccess ? '#10b981' : isFailure ? '#ef4444' : '#334155';

  const bannerBg = isSuccess
    ? 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)'
    : isFailure
    ? 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)'
    : 'linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%)';

  const bannerText = isSuccess ? 'START UDANY' : isFailure ? 'START NIEUDANY' : 'STATUS NIEZNANY';
  const bannerColor = isSuccess ? '#065f46' : isFailure ? '#991b1b' : '#475569';

  return (
    <div
      style={{
        background: '#fff',
        border: '1px solid #e2e8f0',
        borderTop: `3px solid ${cardBorderTop}`,
        borderRadius: '12px',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        transition: 'box-shadow 0.2s, transform 0.2s',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.1)';
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
        <h2 style={{ margin: 0, fontSize: '15px', fontWeight: '700', color: '#0f172a', lineHeight: '1.3' }}>
          {launch.name}
        </h2>
        <span style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '5px',
          padding: '3px 10px',
          borderRadius: '999px',
          fontSize: '11px',
          fontWeight: '600',
          background: statusColors.bg,
          color: statusColors.color,
          whiteSpace: 'nowrap',
          flexShrink: 0,
        }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: statusColors.dot, display: 'inline-block' }} />
          {statusLabel}
        </span>
      </div>

      <div style={{ fontSize: '13px', color: '#64748b' }}>
        {new Date(launch.date_utc).toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' })}
        <span style={{ margin: '0 8px', opacity: 0.4 }}>·</span>
        Lot nr {launch.flight_number}
      </div>

      <div style={{
        borderRadius: '8px',
        height: '64px',
        background: bannerBg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '11px',
        fontWeight: '700',
        letterSpacing: '0.08em',
        color: bannerColor,
      }}>
        {bannerText}
      </div>

      {tags.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
          {tags.map((tag) => <TagBadge key={tag} tag={tag} />)}
        </div>
      )}

      <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
        <Link
          to={`/item/${launch.id}`}
          style={{
            flex: 1,
            textAlign: 'center',
            padding: '8px 12px',
            border: '1px solid #e2e8f0',
            borderRadius: '8px',
            color: '#374151',
            textDecoration: 'none',
            fontSize: '13px',
            fontWeight: '500',
            background: '#f8fafc',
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
            whiteSpace: 'nowrap',
          }}
        >
          {saved ? 'Usuń' : 'Zapisz'}
        </button>
      </div>
    </div>
  );
}