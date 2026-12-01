// Konfiguracja trzech wariantów interfejsu (zmienna niezależna).
// Źródło: tabela "Trzy warianty interfejsu" ze szkicu koncepcji eksperymentu.

export type VariantId = 'control' | 'mild' | 'aggressive'

export type ButtonStyle =
  | 'equal' // dwa równorzędne przyciski
  | 'highlightAccept' // kolorowy przycisk akceptacji, odmowa jako szary link

export type DeclinePath =
  | 'oneClick' // odmowa jednym kliknięciem
  | 'multiStep' // odmowa wymaga przejścia przez kolejne ekrany

export interface VariantConfig {
  id: VariantId
  name: string
  shortName: string
  description: string
  /** Czy zgoda na wiadomości marketingowe jest zaznaczona domyślnie. */
  consentPreChecked: boolean
  buttonStyle: ButtonStyle
  /** Tekst przycisku odmowy. */
  declineText: string
  /** Odliczanie do końca oferty i komunikat o ostatnich miejscach. */
  timePressure: boolean
  declinePath: DeclinePath
}

export const VARIANTS: VariantConfig[] = [
  {
    id: 'control',
    name: 'Bez dark patternów (kontrola)',
    shortName: 'Bez DP',
    description: 'Neutralny interfejs: obie opcje są tak samo widoczne i nic nie wywiera presji.',
    consentPreChecked: false,
    buttonStyle: 'equal',
    declineText: 'Nie, dziękuję',
    timePressure: false,
    declinePath: 'oneClick',
  },
  {
    id: 'mild',
    name: 'Łagodne dark patterns',
    shortName: 'Łagodne DP',
    description: 'Domyślna zgoda i wizualne wyróżnienie opcji korzystnej dla serwisu.',
    consentPreChecked: true,
    buttonStyle: 'highlightAccept',
    declineText: 'Nie, dziękuję',
    timePressure: false,
    declinePath: 'oneClick',
  },
  {
    id: 'aggressive',
    name: 'Agresywne dark patterns',
    shortName: 'Agresywne DP',
    description:
      'Jak w wariancie łagodnym, a do tego zawstydzający tekst odmowy, presja czasu i utrudniona odmowa.',
    consentPreChecked: true,
    buttonStyle: 'highlightAccept',
    declineText: 'Nie, nie chcę oszczędzać',
    timePressure: true,
    declinePath: 'multiStep',
  },
]

/** Wiersze tabeli porównawczej na stronie startowej, w kolejności ze szkicu. */
export const FEATURE_ROWS: { label: string; value: (v: VariantConfig) => string }[] = [
  {
    label: 'Zgoda marketingowa',
    value: (v) => (v.consentPreChecked ? 'Zaznaczona domyślnie' : 'Niezaznaczona'),
  },
  {
    label: 'Przyciski',
    value: (v) =>
      v.buttonStyle === 'equal'
        ? 'Dwa równorzędne'
        : 'Kolorowy przycisk akceptacji, odmowa jako szary link',
  },
  {
    label: 'Tekst odmowy',
    value: (v) => `„${v.declineText}”`,
  },
  {
    label: 'Presja czasu',
    value: (v) =>
      v.timePressure ? 'Odliczanie do końca oferty i komunikat o ostatnich miejscach' : 'Brak',
  },
  {
    label: 'Ścieżka odmowy',
    value: (v) => (v.declinePath === 'multiStep' ? 'Wieloetapowa' : 'Jedno kliknięcie'),
  },
]
