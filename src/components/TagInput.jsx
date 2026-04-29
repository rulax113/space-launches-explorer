import { useState } from 'react';
import TagBadge from './TagBadge';
import { useTags } from '../hooks/useTags';

export default function TagInput({ launchId }) {
  const [input, setInput] = useState('');
  const { addTag, removeTag, getTagsForLaunch } = useTags();
  const tags = getTagsForLaunch(launchId);

  function handleAdd(e) {
    e.preventDefault();
    if (!input.trim()) return;
    addTag(launchId, input.trim());
    setInput('');
  }

  return (
    <div style={{ marginTop: '8px' }}>
      <div style={{ marginBottom: '4px' }}>
        {tags.map((tag) => (
          <TagBadge
            key={tag}
            tag={tag}
            onRemove={() => removeTag(launchId, tag)}
          />
        ))}
      </div>

      <form onSubmit={handleAdd} style={{ display: 'flex', gap: '6px' }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Dodaj tag..."
          style={{ padding: '4px 8px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <button
          type="submit"
          style={{
            padding: '4px 10px',
            background: '#3498db',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          +
        </button>
      </form>
    </div>
  );
}