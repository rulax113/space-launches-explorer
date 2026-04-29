export default function TagBadge({ tag, onRemove }) {
    return (
      <span style={{
        background: '#3498db',
        color: 'white',
        borderRadius: '12px',
        padding: '2px 10px',
        fontSize: '12px',
        marginRight: '4px',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px',
      }}>
        {tag}
        {onRemove && (
          <span
            onClick={onRemove}
            style={{ cursor: 'pointer', fontWeight: 'bold' }}
          >
            ×
          </span>
        )}
      </span>
    );
  }