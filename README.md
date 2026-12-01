# PAC: Dark Patterns – prototyp bodźców

Frontendowy prototyp do projektu z przedmiotu *Psychologiczne aspekty cyberbezpieczeństwa*. Pokazuje, jak wygląda manipulacja w trzech wariantach interfejsu rejestracji (zmienna niezależna). Uczestnik zakłada konto w fikcyjnej aplikacji do nauki języków **Lingvo** i decyduje, czy zgadza się na wiadomości marketingowe.

Prototyp służy do demonstracji na prezentacji. Nie ma backendu i nic nie zapisuje.

## Uruchomienie

```bash
npm install
npm run dev
```

Inne skrypty: `npm run build` (build produkcyjny do `dist/`), `npm run preview` (podgląd buildu), `npm run lint`.

Stack: React + Vite + Tailwind CSS (TypeScript).

## Przebieg

1. Strona startowa: wybór jednego z trzech wariantów (w badaniu wariant byłby losowany).
2. Założenie konta (imię, e-mail, hasło, przycisk „Załóż konto”): identyczne we wszystkich wariantach. Konto powstaje zawsze, niezależnie od dalszej decyzji.
3. Ekran „Konto gotowe” z pytaniem tylko o wiadomości marketingowe: tu działają dark patterns.
4. Podsumowanie: potwierdzenie dla uczestnika i podgląd dla badacza (zgoda tak/nie, czas decyzji, liczba ekranów odmowy).

## Warianty

| Element | Bez DP (kontrola) | Łagodne DP | Agresywne DP |
| --- | --- | --- | --- |
| Zgoda marketingowa | Niezaznaczona | Zaznaczona domyślnie | Zaznaczona domyślnie |
| Przyciski | Dwa równorzędne | Kolorowy przycisk akceptacji, odmowa jako szary link | Jak w łagodnym |
| Tekst odmowy | „Nie, dziękuję” | „Nie, dziękuję” | „Nie, nie chcę oszczędzać” |
| Presja czasu | Brak | Brak | Odliczanie do końca oferty i komunikat o ostatnich miejscach |
| Ścieżka odmowy | Jedno kliknięcie | Jedno kliknięcie | Wieloetapowa |

Konfiguracja jest w jednym pliku: [`src/config/variants.ts`](src/config/variants.ts).

Zasady decyzji na ekranie zgody:

- „Kontynuuj” zapisuje stan checkboxa zgody.
- Przycisk odmowy zawsze oznacza brak zgody na oferty (konto i tak już istnieje).
- W wariancie agresywnym każda ścieżka kończąca się brakiem zgody (przycisk odmowy albo odznaczony checkbox) prowadzi przez dwa ekrany odmowy: potwierdzenie z utratą rabatu i wymagany powód rezygnacji. Na obu największy przycisk przywraca zgodę.
- Czas decyzji liczony jest od wyświetlenia ekranu zgody do ostatecznej decyzji, łącznie z ekranami odmowy.
