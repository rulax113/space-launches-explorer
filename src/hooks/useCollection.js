import { useState, useEffect } from 'react';

function getCollection() {
  try {
    return JSON.parse(localStorage.getItem('spacex-collection')) || [];
  } catch {
    return [];
  }
}

function saveCollection(data) {
  localStorage.setItem('spacex-collection', JSON.stringify(data));
  window.dispatchEvent(new Event('spacex-collection-updated'));
}

export function useCollection() {
  const [collection, setCollection] = useState(getCollection);

  useEffect(() => {
    function onUpdate() {
      setCollection(getCollection());
    }
    window.addEventListener('spacex-collection-updated', onUpdate);
    return () => window.removeEventListener('spacex-collection-updated', onUpdate);
  }, []);

  function addToCollection(launch) {
    const updated = [...collection, launch];
    saveCollection(updated);
    setCollection(updated);
  }

  function removeFromCollection(id) {
    const updated = collection.filter((item) => item.id !== id);
    saveCollection(updated);
    setCollection(updated);
  }

  function isInCollection(id) {
    return collection.some((item) => item.id === id);
  }

  return { collection, addToCollection, removeFromCollection, isInCollection };
}