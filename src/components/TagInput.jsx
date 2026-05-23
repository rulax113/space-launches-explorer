import { useState } from 'react';
import TagBadge from './TagBadge';
import { useTags } from '../hooks/useTags';

export default function TagInput({ launchId }) {
  const [input, setInput] = useState('');
  const { addTag, removeTag, editTag, getTagsForLaunch } = useTags();
  const tags = getTagsForLaunch(launchId);

  function handleAdd(e) {
    e.preventDefault();
    if (!input.trim()) return;
    addTag(launchId, input.trim());
    setInput('');
  }

  return (
    <div style={{ marginTop: '8px' }}>
      {tags.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '8px' }}>
          {tags.map((tag) => (
            <TagBadge
              key={tag}
              tag={tag}
              onRemove={() => removeTag(launchId, tag)}
              onEdit={(old, next) => editTag(launchId, old, next)}
            />
          ))}
          <p style={{ width: '100%', fontSize: '11px', color: '#94a3b8', marginTop: '4px' }}>
            Kliknij dwukrotnie tag aby edytować
          </p>
        </div>
      )}

      <form onSubmit={handleAdd} style={{ display: 'flex', gap: '6px' }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Dodaj tag..."
          maxLength={32}
          style={{
            padding: '6px 10px',
            border: '1px solid #d1d5db',
            borderRadius: '6px',
            fontSize: '13px',
            outline: 'none',
            width: '160px',
          }}
        />
        <button
          type="submit"
          style={{
            padding: '6px 12px',
            background: '#1d4ed8',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '13px',
            fontWeight: '600',
          }}
        >
          + Dodaj
        </button>
      </form>
    </div>
  );
}