# SpaceX Mission Explorer

## Opis

Aplikacja webowa umożliwiająca przeglądanie misji kosmicznych SpaceX z wykorzystaniem publicznego API.

## Funkcjonalności

* wyszukiwanie misji
* wyświetlanie listy wyników
* filtrowanie danych
* tagowanie wyników
* widok szczegółów misji
* zapisywanie wybranych elementów (localStorage)

## Technologie

* React
* Vite
* React Router
* TanStack Query
* React Hook Form
* ESLint
* Prettier

## Uruchomienie

```
npm install
npm run dev
```

## Struktura projektu

```
src/
  components/   - komponenty wielokrotnego użytku
  pages/        - widoki aplikacji
  services/     - komunikacja z API
  hooks/        - własne hooki
  utils/        - funkcje pomocnicze
```

## API

Aplikacja korzysta z publicznego SpaceX API v4.
