const BASE_URL = 'https://api.spacexdata.com/v4';

export async function fetchLaunches() {
  const response = await fetch(`${BASE_URL}/launches/query`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      query: {},
      options: {
        limit: 50,
        sort: { date_utc: 'desc' },
      },
    }),
  });

  if (!response.ok) throw new Error('Nie udalo sie pobrac misji');

  const data = await response.json();
  return data.docs;
}

export async function searchLaunches(name) {
  const response = await fetch(`${BASE_URL}/launches/query`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      query: {
        name: { $regex: name, $options: 'i' },
      },
      options: {
        limit: 50,
        sort: { date_utc: 'desc' },
      },
    }),
  });

  if (!response.ok) throw new Error('Nie udalo sie wyszukac misji');

  const data = await response.json();
  return data.docs;
}

export async function fetchLaunchById(id) {
  const response = await fetch(`${BASE_URL}/launches/${id}`);

  if (!response.ok) throw new Error('Nie udalo sie pobrac szczegolów misji');

  return response.json();
}