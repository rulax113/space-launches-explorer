import { useState } from 'react';

export function useCollection() {
  const [collection, setCollection] = useState(() => {
    const saved = localStorage.getItem('spacex-collection');
    return saved ? JSON.parse(saved) : [];
  });

  return { collection, setCollection };
}