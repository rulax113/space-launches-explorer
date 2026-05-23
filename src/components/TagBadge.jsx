import { useState } from 'react';

export default function TagBadge({ tag, onRemove, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(tag);

  function commit() {
    const trimmed = value.trim();
    if (trimmed && trimmed !== tag && onEdit) onEdit(tag, trimmed);
    else setValue(tag);
    setEditing(false);
  }

  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '4px',
      background: '#eff6ff',
      color: '#1d4ed8',
      border: '1px solid #bfdbfe',
      borderRadius: '999px',
      padding: '3px 10px',
      fontSize: '12px',
      fontWeight: '500',
    }}>
      {editing ? (
        <input
          autoFocus
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => {
            if (e.key === 'Enter') commit();
            if (e.key === 'Escape') { setValue(tag); setEditing(false); }
          }}
          style={{
            width: '80px', border: 'none', outline: 'none',
            background: 'transparent', color: '#1d4ed8',
            fontSize: '12px', fontFamily: 'inherit',
          }}
        />
      ) : (
        <span
          onDoubleClick={() => onEdit && setEditing(true)}
          title={onEdit ? 'Kliknij dwukrotnie aby edytować' : undefined}
          style={{ cursor: onEdit ? 'text' : 'default' }}
        >
          {tag}
        </span>
      )}
      {onRemove && !editing && (
        <button
          onClick={(e) => { e.stopPropagation(); onRemove(); }}
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: '#93c5fd', fontSize: '14px', padding: 0,
            lineHeight: 1, display: 'flex', alignItems: 'center',
          }}
          aria-label={`Usuń tag ${tag}`}
        >
          ×
        </button>
      )}
    </span>
  );
}