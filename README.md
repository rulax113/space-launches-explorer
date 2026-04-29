# 🚀 SpaceX Explorer

Aplikacja SPA do eksplorowania misji kosmicznych SpaceX.

## Opis

Projekt pozwala przeglądać, wyszukiwać i zapisywać misje SpaceX.
Użytkownik może filtrować wyniki, tagować misje i tworzyć własną kolekcję.

## Technologie

- React 18 + Vite
- React Router v6
- TanStack Query v5
- React Hook Form
- Vitest + React Testing Library
- ESLint + Prettier

## Uruchomienie

```bash
npm install
npm run dev
```

## Testy

```bash
npm test
```

## Architektura
src/
├── components/   # komponenty UI (LaunchCard, Navbar, FilterBar, TagInput)
├── pages/        # widoki (SearchPage, DetailsPage, CollectionPage)
├── hooks/        # logika (useLaunches, useCollection, useFilters, useTags)
├── services/     # komunikacja z API (spacex.js)
├── tests/        # testy automatyczne
└── utils/        # funkcje pomocnicze

## Integracja z API

Projekt używa publicznego SpaceX API v4 (https://api.spacexdata.com/v4).
Komunikacja odbywa się przez POST /launches/query z filtrowaniem po nazwie.
Cała logika HTTP jest wydzielona do warstwy services/.

## Funkcjonalności dodatkowe

### Filtrowanie wyników
Użytkownik może filtrować misje po statusie (sukces/porażka) oraz roku startu.
Logika filtrowania jest wydzielona do hooka useFilters.

### Tagowanie misji
Użytkownik może dodawać własne tagi do każdej misji na stronie szczegółów.
Tagi są zapisywane w localStorage i widoczne przy kolejnych wizytach.

## Decyzje projektowe

- TanStack Query do cachowania danych z API zamiast useEffect
- localStorage do trwałości kolekcji i tagów bez potrzeby backendu
- Podział na hooks/ i services/ dla czytelności i testowalności kodu