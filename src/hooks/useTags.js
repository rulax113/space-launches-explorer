import { useState } from 'react';

export function useTags() {
  const [tags, setTags] = useState(() => {
    const saved = localStorage.getItem('spacex-tags');
    return saved ? JSON.parse(saved) : {};
  });

  function addTag(launchId, tag) {
    const current = tags[launchId] || [];
    if (current.includes(tag)) return;
    const updated = { ...tags, [launchId]: [...current, tag] };
    setTags(updated);
    localStorage.setItem('spacex-tags', JSON.stringify(updated));
  }

  function removeTag(launchId, tag) {
    const current = tags[launchId] || [];
    const updated = {
      ...tags,
      [launchId]: current.filter((t) => t !== tag),
    };
    setTags(updated);
    localStorage.setItem('spacex-tags', JSON.stringify(updated));
  }

  function getTagsForLaunch(launchId) {
    return tags[launchId] || [];
  }

  return { addTag, removeTag, getTagsForLaunch };
}