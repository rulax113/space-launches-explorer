const BASE_URL = 'https://api.spacexdata.com/v4';

export async function fetchLaunches() {
  const response = await fetch(`${BASE_URL}/launches`);

  if (!response.ok) {
    throw new Error('Nie udało się pobrać misji');
  }

  return response.json();
}

export async function fetchLaunchById(id) {
  const response = await fetch(`${BASE_URL}/launches/${id}`);

  if (!response.ok) {
    throw new Error('Nie udało się pobrać szczegółów misji');
  }

  return response.json();
}