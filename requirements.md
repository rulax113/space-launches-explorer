# Wymagania projektu semestralnego React

## Cel projektu

Celem projektu jest zaprojektowanie i zaimplementowanie nowoczesnej aplikacji internetowej typu **Single Page Application (SPA)** z użyciem **React** oraz współczesnego toolchainu frontendowego.

Projekt ma rozwijać umiejętności:

- projektowania architektury aplikacji frontendowej,
- pracy z komponentami funkcyjnymi i hookami,
- integracji z zewnętrznym API,
- zarządzania stanem lokalnym i stanem danych serwerowych,
- testowania interfejsu użytkownika,
- pracy z repozytorium Git i dokumentowania decyzji projektowych.

Projekt jest realizowany indywidualnie.

## Stos technologiczny

Projekt musi zostać wykonany z użyciem poniższych technologii:

### Technologie obowiązkowe
- **React**
- **Vite**
- **React Router**
- **TanStack Query**
- **React Hook Form** lub formularze oparte o hooki React
- **React Testing Library**
- **Vitest**
- **ESLint**
- **Prettier**
- **Git + GitHub**

### Podejście obowiązkowe
- komponenty **funkcyjne**
- hooki React
- nowoczesny routing
- warstwa serwisów do komunikacji z API
- rozdzielenie logiki od warstwy prezentacji

## Wymagania architektoniczne

Aplikacja musi być zbudowana zgodnie z podejściem warstwowym.

Rekomendowana struktura:

```text
src/
├── components/
├── pages/
├── hooks/
├── services/
├── router/
├── types/
├── utils/
└── tests/
```

### Obowiązkowe elementy architektury
- warstwa komponentów UI,
- warstwa stron,
- routing aplikacji,
- warstwa usług do komunikacji z API,
- hooki lub logika pośrednicząca,
- czytelny podział odpowiedzialności.

## Wymagania funkcjonalne 

Każda aplikacja musi zawierać poniższe elementy, niezależnie od przydzielonego tematu.

### Wyszukiwanie danych
Aplikacja musi umożliwiać wyszukiwanie danych pobieranych z zewnętrznego REST API.

### Lista wyników
Aplikacja musi prezentować wyniki w formie listy lub siatki.

### Widok szczegółów
Aplikacja musi posiadać podstronę szczegółów elementu.

### Kolekcja użytkownika
Aplikacja musi umożliwiać zapisanie wybranych elementów do własnej kolekcji użytkownika, np.:
- ulubione,
- zapisane,
- obserwowane,
- do porównania.

### Trwałość danych użytkownika
Dane użytkownika muszą być zapisywane lokalnie, np. w:
- `localStorage`,
- `sessionStorage`,
- lub innym uzasadnionym mechanizmie po stronie klienta.

### Obsługa stanów aplikacji
Aplikacja musi obsługiwać:
- stan ładowania,
- stan błędu,
- pusty stan wyników,
- sukces operacji użytkownika.

## Routing

Aplikacja musi wykorzystywać **React Router**.

Minimalny zestaw tras:

```text
/
/search
/item/:id
/collection
```

Dopuszczalne są inne nazwy tras, jeśli są logiczne dla danego projektu.

## Integracja z API

Projekt musi wykorzystywać zewnętrzne API.

### Wymagania
- pobieranie danych z API,
- parametryzacja zapytań,
- obsługa błędów,
- wydzielenie komunikacji do warstwy `services/`,
- użycie **TanStack Query** do pobierania i zarządzania danymi serwerowymi.

Nie wolno umieszczać logiki HTTP bezpośrednio w komponentach widoku, jeśli prowadzi to do nieczytelnej architektury.

## Formularze

Projekt musi zawierać co najmniej jeden formularz użytkownika, np.:
- wyszukiwarka,
- formularz filtrowania,
- formularz tworzenia kolekcji,
- formularz notatki użytkownika.

W formularzu należy zastosować:
- walidację,
- czytelne komunikaty błędów,
- obsługę stanu formularza.

Preferowane rozwiązanie: **React Hook Form**.

## Zarządzanie stanem

**Obowiązkowo**
- stan danych z API: **TanStack Query**
- stan interfejsu lub użytkownika: hooki React, Context API albo inne uzasadnione lekkie rozwiązanie

## Testowanie

Projekt musi zawierać **minimum 2 testy automatyczne**.

### Narzędzia obowiązkowe
- **React Testing Library**
- **Vitest**

### Zalecane obszary testów
- renderowanie komponentu listy,
- działanie formularza,
- interakcja użytkownika,
- renderowanie widoku szczegółów,
- reakcja na stan pusty lub błąd.

Testy mają sprawdzać zachowanie aplikacji z perspektywy użytkownika.

## Wymagania jakościowe

Projekt musi spełniać następujące wymagania jakościowe:

- czytelne nazewnictwo plików, komponentów i funkcji,
- spójne formatowanie kodu,
- brak dużych, monolitycznych komponentów bez uzasadnienia,
- podstawowa modularność,
- brak nieużywanego kodu,
- sensowna struktura katalogów,
- podstawowa dbałość o dostępność interfejsu.


## Wymagania dotyczące Git i GitHub

Projekt musi być rozwijany w repozytorium GitHub.

### Minimalne wymagania
- minimum **20 commitów** w historii projektu,
- commity rozłożone w czasie,
- czytelne komunikaty commitów,
- regularne publikowanie zmian do repozytorium.

### Zalecany format commitów
- `feat:`
- `fix:`
- `refactor:`
- `test:`
- `docs:`

Przykłady:

```yaml
feat: dodanie widoku wyników wyszukiwania
fix: poprawa obsługi błędu API
refactor: wydzielenie logiki filtrowania do hooka
test: dodanie testu formularza wyszukiwania
docs: aktualizacja opisu architektury
```

Projekt musi zawierać:

- czytelny kod
- jednolite formatowanie
- uporządkowaną strukture folderów i plików
- konfigurację ESLint i Prettier

## Wymagania Git

**Obowiązkowo**:

- użycie Git
- wrzucanie zmiany do repozytorium (push)
- wrzucanie zmiany regularnie (commit)
- używanie opisowych i jasnych wiadomości (commit)

Przykłady:

```yaml
feat: add task creation form 
fix: correct API error handling 
refactor: simplify component structure 
test: add component tests 
docs: update README
```

## Dokumentacja projektu

Repozytorium musi zawierać plik `README.md`.

### README musi zawierać
- tytuł projektu,
- krótki opis problemu, który rozwiązuje aplikacja,
- użyte technologie,
- instrukcję uruchomienia,
- opis architektury,
- opis integracji z API,
- opis dwóch funkcjonalności dodatkowych,
- krótkie uzasadnienie decyzji projektowych.

## Wymagania antykopiujące i weryfikacyjne

W związku z łatwym dostępem do internetu i narzędzi AI projekt podlega dodatkowej weryfikacji.

### Student musi być gotowy do:
- krótkiej prezentacji działania aplikacji,
- odpowiedzi na pytania dotyczące własnego kodu,
- uzasadnienia decyzji architektonicznych,
- wskazania fragmentów kodu odpowiedzialnych za konkretne funkcje.

### Ocenie podlega również:
- zgodność kodu z historią commitów,
- spójność repozytorium,
- umiejętność omówienia projektu.

Oznacza to, że samo posiadanie działającego kodu nie jest wystarczające.

## Funkcjonalności dodatkowe

Każdy student otrzymuje **2 funkcjonalności dodatkowe**, które są obowiązkowe dla jego indywidualnego wariantu projektu.

Przykładowe funkcjonalności dodatkowe:
- filtrowanie wyników,
- sortowanie,
- paginacja,
- infinite scroll,
- dark mode,
- statystyki,
- dashboard,
- tagowanie,
- historia wyszukiwania,
- eksport danych,
- ranking,
- porównywanie elementów.


## Minimalne wymagania zaliczeniowe

Aby uzyskać ocenę pozytywną, projekt musi zawierać:

- działającą aplikację SPA,
- routing,
- integrację z przydzielonym API,
- listę wyników,
- widok szczegółów,
- kolekcję użytkownika,
- trwałość danych użytkownika,
- dwie funkcjonalności dodatkowe,
- minimum 2 testy,
- repozytorium GitHub,
- README,
- minimum 20 commitów.

## Uruchomienie projektu

Projekt musi uruchamiać się poleceniami:

```bash
npm install
npm run dev
```

W przypadku dodatkowej konfiguracji student musi ją opisać w `README.md`.