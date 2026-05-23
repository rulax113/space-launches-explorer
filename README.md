# SpaceX Explorer

Aplikacja SPA do przeglądania misji kosmicznych SpaceX. Umożliwia wyszukiwanie, filtrowanie, tagowanie misji oraz tworzenie własnej kolekcji.

## Funkcjonalności

- Przeglądanie misji SpaceX z podziałem na sukces / porażkę
- Wyszukiwanie misji po nazwie z przyciskiem reset
- Filtrowanie po roku startu i statusie misji
- Tagowanie misji — dodawanie, edytowanie (dwuklik) i usuwanie tagów
- Filtrowanie listy misji po własnych tagach
- Zapisywanie misji do prywatnej kolekcji
- Dane kolekcji i tagów przechowywane w localStorage

## Technologie

- **React 18** + **Vite** — framework i bundler
- **React Router v6** — routing SPA
- **TanStack Query v5** — fetching i cachowanie danych z API
- **SpaceX API v4** — publiczne REST API

## Uruchomienie

```bash
npm install
npm run dev
```

Aplikacja dostępna pod `http://localhost:5173`

## Struktura projektu

**components/**
- `LaunchCard.jsx` — karta misji z tagami i akcjami
- `Navbar.jsx` — nawigacja z aktywnym linkiem
- `FilterBar.jsx` — selecty statusu i roku
- `TagBadge.jsx` — tag z edycją i usuwaniem
- `TagInput.jsx` — formularz dodawania tagów

**pages/**
- `SearchPage.jsx` — lista misji z wyszukiwarką
- `DetailsPage.jsx` — szczegóły pojedynczej misji
- `CollectionPage.jsx` — zapisane misje

**hooks/**
- `useLaunches.js` — pobieranie listy misji
- `useLaunchDetails.js` — pobieranie szczegółów misji
- `useFilters.js` — logika filtrowania i wyszukiwania
- `useCollection.js` — zarządzanie kolekcją
- `useTags.js` — CRUD tagów

**services/**
- `spacex.js` — komunikacja z API SpaceX v4

**router/**
- `index.jsx` — definicja tras aplikacji

## API

Projekt używa publicznego **SpaceX API v4** (`https://api.spacexdata.com/v4`).

| Endpoint | Opis |
|----------|------|
| `POST /launches/query` | Lista misji z filtrowaniem |
| `GET /launches/:id` | Szczegóły misji |

## Przechowywanie danych

Aplikacja nie wymaga backendu ani logowania. Dane użytkownika zapisywane lokalnie:

| Klucz localStorage | Zawartość |
|--------------------|-----------|
| `spacex-collection` | Lista zapisanych misji |
| `spacex-tags` | Tagi przypisane do misji |