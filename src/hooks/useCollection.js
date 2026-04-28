import { useState } from 'react';

export function useCollection() {
  const [collection, setCollection] = useState(() => {
    const saved = localStorage.getItem('spacex-collection');
    return saved ? JSON.parse(saved) : [];
  });

  function addToCollection(launch) {
    const updated = [...collection, launch];
    setCollection(updated);
    localStorage.setItem('spacex-collection', JSON.stringify(updated));
  }

  function removeFromCollection(id) {
    const updated = collection.filter((item) => item.id !== id);
    setCollection(updated);
    localStorage.setItem('spacex-collection', JSON.stringify(updated));
  }

  function isInCollection(id) {
    return collection.some((item) => item.id === id);
  }

  return { collection, addToCollection, removeFromCollection, isInCollection };
}