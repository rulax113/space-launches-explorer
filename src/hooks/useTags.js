import { useState } from 'react';

export function useTags() {
  const [tags, setTags] = useState(() => {
    const saved = localStorage.getItem('spacex-tags');
    return saved ? JSON.parse(saved) : {};
  });

  function save(updated) {
    setTags(updated);
    localStorage.setItem('spacex-tags', JSON.stringify(updated));
  }

  function addTag(launchId, tag) {
    const current = tags[launchId] || [];
    if (current.includes(tag)) return;
    save({ ...tags, [launchId]: [...current, tag] });
  }

  function removeTag(launchId, tag) {
    const current = tags[launchId] || [];
    save({ ...tags, [launchId]: current.filter((t) => t !== tag) });
  }

  function editTag(launchId, oldTag, newTag) {
    const trimmed = newTag.trim();
    if (!trimmed || trimmed === oldTag) return;
    const current = tags[launchId] || [];
    if (current.includes(trimmed)) return;
    save({ ...tags, [launchId]: current.map((t) => (t === oldTag ? trimmed : t)) });
  }

  function getTagsForLaunch(launchId) {
    return tags[launchId] || [];
  }

  return { addTag, removeTag, editTag, getTagsForLaunch };
}