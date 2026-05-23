const BASE_URL = 'https://api.spacexdata.com/v4';

export async function fetchLaunches() {
  const response = await fetch(`${BASE_URL}/launches`);
  if (!response.ok) throw new Error('Nie udało się pobrać misji');
  const data = await response.json();
  return data
    .sort((a, b) => new Date(b.date_utc) - new Date(a.date_utc))
    .slice(0, 50);
}

export async function searchLaunches(name) {
  const response = await fetch(`${BASE_URL}/launches`);
  if (!response.ok) throw new Error('Nie udało się pobrać misji');
  const data = await response.json();
  return data
    .filter((l) => l.name.toLowerCase().includes(name.toLowerCase()))
    .sort((a, b) => new Date(b.date_utc) - new Date(a.date_utc))
    .slice(0, 50);
}

export async function fetchLaunchById(id) {
  const response = await fetch(`${BASE_URL}/launches/${id}`);
  if (!response.ok) throw new Error('Nie udało się pobrać szczegółów misji');
  return response.json();
}