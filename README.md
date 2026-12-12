# Liverpool FC — React

Projekt strony o klubie Liverpool FC wykonany w React. Aplikacja pozwala sprawdzić skład drużyny, wyniki poprzednich meczów oraz terminarz kolejnych spotkań.

## Funkcje
- Wyświetlanie składu Liverpoolu z API Ninjas
- Wyszukiwanie zawodników
- Poprzednie i następne mecze z filtrowaniem (dom, wyjazd)
- Dodawanie komentarzy kibiców
- Zapisywanie komentarzy w localStorage
- Zmiana motywu jasny/ciemny

## Technologie
- React + Vite
- JavaScript
- CSS
- React Router
- API Ninjas
- JSONPlaceholder (POST)

## Uruchomienie

Po pobraniu projektu w terminalu:

```bash
npm install
npm run dev
```

Następnie otwieramy adres podany w terminalu.

## Komponenty

- `Navigation` – menu strony
- `PlayerCard` – wyświetlanie zawodnika
- `MatchCard` – wyświetlanie meczu
- `FanForm` – formularz dodawania komentarza
- `useFetch` – pobieranie danych z API

## Co było najtrudniejsze?

Największym problemem było pobieranie danych z API i ich poprawne wyświetlanie. Rozwiązałem to za pomocą własnego hooka `useFetch`, który obsługuje pobieranie danych i błędy.

## Co można dodać w przyszłości?

W przyszłości chciałbym dodać tabelę Premier League, statystyki zawodników i możliwość dodawania ulubionych piłkarzy.