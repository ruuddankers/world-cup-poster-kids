export interface Team {
  code: string; // ISO country code
  name: string; // Dutch name
  flag: string; // emoji flag
}

export interface Group {
  id: string; // "A" through "L"
  teams: Team[];
}

export interface Match {
  id: string;
  round: "group" | "r32" | "r16" | "qf" | "sf" | "3rd" | "final";
  group?: string;
  matchNumber: number;
  date: string;
  homeTeam: string; // team code or placeholder like "1A" (winner group A)
  awayTeam: string;
  venue?: string;
}

export const COUNTRIES: Record<string, Team> = {
  NL: { code: "NL", name: "Nederland", flag: "🇳🇱" },
  DE: { code: "DE", name: "Duitsland", flag: "🇩🇪" },
  FR: { code: "FR", name: "Frankrijk", flag: "🇫🇷" },
  ES: { code: "ES", name: "Spanje", flag: "🇪🇸" },
  GB: { code: "GB", name: "Engeland", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" },
  PT: { code: "PT", name: "Portugal", flag: "🇵🇹" },
  IT: { code: "IT", name: "Italië", flag: "🇮🇹" },
  BE: { code: "BE", name: "België", flag: "🇧🇪" },
  HR: { code: "HR", name: "Kroatië", flag: "🇭🇷" },
  CH: { code: "CH", name: "Zwitserland", flag: "🇨🇭" },
  DK: { code: "DK", name: "Denemarken", flag: "🇩🇰" },
  TR: { code: "TR", name: "Turkije", flag: "🇹🇷" },
  RS: { code: "RS", name: "Servië", flag: "🇷🇸" },
  PL: { code: "PL", name: "Polen", flag: "🇵🇱" },
  AT: { code: "AT", name: "Oostenrijk", flag: "🇦🇹" },
  UA: { code: "UA", name: "Oekraïne", flag: "🇺🇦" },
  AR: { code: "AR", name: "Argentinië", flag: "🇦🇷" },
  BR: { code: "BR", name: "Brazilië", flag: "🇧🇷" },
  UY: { code: "UY", name: "Uruguay", flag: "🇺🇾" },
  CO: { code: "CO", name: "Colombia", flag: "🇨🇴" },
  EC: { code: "EC", name: "Ecuador", flag: "🇪🇨" },
  VE: { code: "VE", name: "Venezuela", flag: "🇻🇪" },
  US: { code: "US", name: "Verenigde Staten", flag: "🇺🇸" },
  MX: { code: "MX", name: "Mexico", flag: "🇲🇽" },
  CA: { code: "CA", name: "Canada", flag: "🇨🇦" },
  CR: { code: "CR", name: "Costa Rica", flag: "🇨🇷" },
  PA: { code: "PA", name: "Panama", flag: "🇵🇦" },
  JM: { code: "JM", name: "Jamaica", flag: "🇯🇲" },
  MA: { code: "MA", name: "Marokko", flag: "🇲🇦" },
  SN: { code: "SN", name: "Senegal", flag: "🇸🇳" },
  NG: { code: "NG", name: "Nigeria", flag: "🇳🇬" },
  EG: { code: "EG", name: "Egypte", flag: "🇪🇬" },
  CM: { code: "CM", name: "Kameroen", flag: "🇨🇲" },
  CI: { code: "CI", name: "Ivoorkust", flag: "🇨🇮" },
  TN: { code: "TN", name: "Tunesië", flag: "🇹🇳" },
  CD: { code: "CD", name: "DR Congo", flag: "🇨🇩" },
  ZA: { code: "ZA", name: "Zuid-Afrika", flag: "🇿🇦" },
  JP: { code: "JP", name: "Japan", flag: "🇯🇵" },
  KR: { code: "KR", name: "Zuid-Korea", flag: "🇰🇷" },
  AU: { code: "AU", name: "Australië", flag: "🇦🇺" },
  IR: { code: "IR", name: "Iran", flag: "🇮🇷" },
  SA: { code: "SA", name: "Saudi-Arabië", flag: "🇸🇦" },
  IQ: { code: "IQ", name: "Irak", flag: "🇮🇶" },
  JO: { code: "JO", name: "Jordanië", flag: "🇯🇴" },
  UZ: { code: "UZ", name: "Oezbekistan", flag: "🇺🇿" },
  NZ: { code: "NZ", name: "Nieuw-Zeeland", flag: "🇳🇿" },
  BO: { code: "BO", name: "Bolivia", flag: "🇧🇴" },
  ID: { code: "ID", name: "Indonesië", flag: "🇮🇩" },
};

// WK 2026 groepen (12 groepen, 4 teams elk)
export const GROUPS: Group[] = [
  { id: "A", teams: [COUNTRIES.US, COUNTRIES.MA, COUNTRIES.UY, COUNTRIES.PL] },
  { id: "B", teams: [COUNTRIES.MX, COUNTRIES.GB, COUNTRIES.TN, COUNTRIES.UZ] },
  { id: "C", teams: [COUNTRIES.CA, COUNTRIES.DE, COUNTRIES.SN, COUNTRIES.NZ] },
  { id: "D", teams: [COUNTRIES.FR, COUNTRIES.JP, COUNTRIES.ZA, COUNTRIES.EC] },
  { id: "E", teams: [COUNTRIES.ES, COUNTRIES.AU, COUNTRIES.NG, COUNTRIES.BO] },
  { id: "F", teams: [COUNTRIES.BR, COUNTRIES.RS, COUNTRIES.SA, COUNTRIES.PA] },
  { id: "G", teams: [COUNTRIES.AR, COUNTRIES.PT, COUNTRIES.CM, COUNTRIES.JO] },
  { id: "H", teams: [COUNTRIES.NL, COUNTRIES.IR, COUNTRIES.CO, COUNTRIES.JM] },
  { id: "I", teams: [COUNTRIES.IT, COUNTRIES.KR, COUNTRIES.CI, COUNTRIES.AT] },
  { id: "J", teams: [COUNTRIES.BE, COUNTRIES.TR, COUNTRIES.EG, COUNTRIES.CR] },
  { id: "K", teams: [COUNTRIES.HR, COUNTRIES.CH, COUNTRIES.CD, COUNTRIES.VE] },
  { id: "L", teams: [COUNTRIES.DK, COUNTRIES.UA, COUNTRIES.IQ, COUNTRIES.ID] },
];

// Speelschema groepsfase (matchday 1, 2, 3 per groep)
export const GROUP_MATCHES: Match[] = [
  // Groep A
  { id: "A1", round: "group", group: "A", matchNumber: 1, date: "11 jun", homeTeam: "US", awayTeam: "MA" },
  { id: "A2", round: "group", group: "A", matchNumber: 2, date: "11 jun", homeTeam: "UY", awayTeam: "PL" },
  { id: "A3", round: "group", group: "A", matchNumber: 3, date: "15 jun", homeTeam: "US", awayTeam: "PL" },
  { id: "A4", round: "group", group: "A", matchNumber: 4, date: "15 jun", homeTeam: "UY", awayTeam: "MA" },
  { id: "A5", round: "group", group: "A", matchNumber: 5, date: "19 jun", homeTeam: "US", awayTeam: "UY" },
  { id: "A6", round: "group", group: "A", matchNumber: 6, date: "19 jun", homeTeam: "MA", awayTeam: "PL" },
  // Groep B
  { id: "B1", round: "group", group: "B", matchNumber: 1, date: "11 jun", homeTeam: "MX", awayTeam: "GB" },
  { id: "B2", round: "group", group: "B", matchNumber: 2, date: "12 jun", homeTeam: "TN", awayTeam: "UZ" },
  { id: "B3", round: "group", group: "B", matchNumber: 3, date: "15 jun", homeTeam: "MX", awayTeam: "UZ" },
  { id: "B4", round: "group", group: "B", matchNumber: 4, date: "16 jun", homeTeam: "TN", awayTeam: "GB" },
  { id: "B5", round: "group", group: "B", matchNumber: 5, date: "20 jun", homeTeam: "MX", awayTeam: "TN" },
  { id: "B6", round: "group", group: "B", matchNumber: 6, date: "20 jun", homeTeam: "GB", awayTeam: "UZ" },
  // Groep C
  { id: "C1", round: "group", group: "C", matchNumber: 1, date: "12 jun", homeTeam: "CA", awayTeam: "DE" },
  { id: "C2", round: "group", group: "C", matchNumber: 2, date: "12 jun", homeTeam: "SN", awayTeam: "NZ" },
  { id: "C3", round: "group", group: "C", matchNumber: 3, date: "16 jun", homeTeam: "CA", awayTeam: "NZ" },
  { id: "C4", round: "group", group: "C", matchNumber: 4, date: "16 jun", homeTeam: "SN", awayTeam: "DE" },
  { id: "C5", round: "group", group: "C", matchNumber: 5, date: "20 jun", homeTeam: "CA", awayTeam: "SN" },
  { id: "C6", round: "group", group: "C", matchNumber: 6, date: "20 jun", homeTeam: "DE", awayTeam: "NZ" },
  // Groep D
  { id: "D1", round: "group", group: "D", matchNumber: 1, date: "12 jun", homeTeam: "FR", awayTeam: "JP" },
  { id: "D2", round: "group", group: "D", matchNumber: 2, date: "13 jun", homeTeam: "ZA", awayTeam: "EC" },
  { id: "D3", round: "group", group: "D", matchNumber: 3, date: "17 jun", homeTeam: "FR", awayTeam: "EC" },
  { id: "D4", round: "group", group: "D", matchNumber: 4, date: "17 jun", homeTeam: "ZA", awayTeam: "JP" },
  { id: "D5", round: "group", group: "D", matchNumber: 5, date: "21 jun", homeTeam: "FR", awayTeam: "ZA" },
  { id: "D6", round: "group", group: "D", matchNumber: 6, date: "21 jun", homeTeam: "JP", awayTeam: "EC" },
  // Groep E
  { id: "E1", round: "group", group: "E", matchNumber: 1, date: "13 jun", homeTeam: "ES", awayTeam: "AU" },
  { id: "E2", round: "group", group: "E", matchNumber: 2, date: "13 jun", homeTeam: "NG", awayTeam: "BO" },
  { id: "E3", round: "group", group: "E", matchNumber: 3, date: "17 jun", homeTeam: "ES", awayTeam: "BO" },
  { id: "E4", round: "group", group: "E", matchNumber: 4, date: "18 jun", homeTeam: "NG", awayTeam: "AU" },
  { id: "E5", round: "group", group: "E", matchNumber: 5, date: "22 jun", homeTeam: "ES", awayTeam: "NG" },
  { id: "E6", round: "group", group: "E", matchNumber: 6, date: "22 jun", homeTeam: "AU", awayTeam: "BO" },
  // Groep F
  { id: "F1", round: "group", group: "F", matchNumber: 1, date: "13 jun", homeTeam: "BR", awayTeam: "RS" },
  { id: "F2", round: "group", group: "F", matchNumber: 2, date: "14 jun", homeTeam: "SA", awayTeam: "PA" },
  { id: "F3", round: "group", group: "F", matchNumber: 3, date: "18 jun", homeTeam: "BR", awayTeam: "PA" },
  { id: "F4", round: "group", group: "F", matchNumber: 4, date: "18 jun", homeTeam: "SA", awayTeam: "RS" },
  { id: "F5", round: "group", group: "F", matchNumber: 5, date: "22 jun", homeTeam: "BR", awayTeam: "SA" },
  { id: "F6", round: "group", group: "F", matchNumber: 6, date: "22 jun", homeTeam: "RS", awayTeam: "PA" },
  // Groep G
  { id: "G1", round: "group", group: "G", matchNumber: 1, date: "14 jun", homeTeam: "AR", awayTeam: "PT" },
  { id: "G2", round: "group", group: "G", matchNumber: 2, date: "14 jun", homeTeam: "CM", awayTeam: "JO" },
  { id: "G3", round: "group", group: "G", matchNumber: 3, date: "18 jun", homeTeam: "AR", awayTeam: "JO" },
  { id: "G4", round: "group", group: "G", matchNumber: 4, date: "19 jun", homeTeam: "CM", awayTeam: "PT" },
  { id: "G5", round: "group", group: "G", matchNumber: 5, date: "23 jun", homeTeam: "AR", awayTeam: "CM" },
  { id: "G6", round: "group", group: "G", matchNumber: 6, date: "23 jun", homeTeam: "PT", awayTeam: "JO" },
  // Groep H
  { id: "H1", round: "group", group: "H", matchNumber: 1, date: "14 jun", homeTeam: "NL", awayTeam: "IR" },
  { id: "H2", round: "group", group: "H", matchNumber: 2, date: "15 jun", homeTeam: "CO", awayTeam: "JM" },
  { id: "H3", round: "group", group: "H", matchNumber: 3, date: "19 jun", homeTeam: "NL", awayTeam: "JM" },
  { id: "H4", round: "group", group: "H", matchNumber: 4, date: "19 jun", homeTeam: "CO", awayTeam: "IR" },
  { id: "H5", round: "group", group: "H", matchNumber: 5, date: "23 jun", homeTeam: "NL", awayTeam: "CO" },
  { id: "H6", round: "group", group: "H", matchNumber: 6, date: "23 jun", homeTeam: "IR", awayTeam: "JM" },
  // Groep I
  { id: "I1", round: "group", group: "I", matchNumber: 1, date: "15 jun", homeTeam: "IT", awayTeam: "KR" },
  { id: "I2", round: "group", group: "I", matchNumber: 2, date: "15 jun", homeTeam: "CI", awayTeam: "AT" },
  { id: "I3", round: "group", group: "I", matchNumber: 3, date: "19 jun", homeTeam: "IT", awayTeam: "AT" },
  { id: "I4", round: "group", group: "I", matchNumber: 4, date: "20 jun", homeTeam: "CI", awayTeam: "KR" },
  { id: "I5", round: "group", group: "I", matchNumber: 5, date: "24 jun", homeTeam: "IT", awayTeam: "CI" },
  { id: "I6", round: "group", group: "I", matchNumber: 6, date: "24 jun", homeTeam: "KR", awayTeam: "AT" },
  // Groep J
  { id: "J1", round: "group", group: "J", matchNumber: 1, date: "15 jun", homeTeam: "BE", awayTeam: "TR" },
  { id: "J2", round: "group", group: "J", matchNumber: 2, date: "16 jun", homeTeam: "EG", awayTeam: "CR" },
  { id: "J3", round: "group", group: "J", matchNumber: 3, date: "20 jun", homeTeam: "BE", awayTeam: "CR" },
  { id: "J4", round: "group", group: "J", matchNumber: 4, date: "20 jun", homeTeam: "EG", awayTeam: "TR" },
  { id: "J5", round: "group", group: "J", matchNumber: 5, date: "24 jun", homeTeam: "BE", awayTeam: "EG" },
  { id: "J6", round: "group", group: "J", matchNumber: 6, date: "24 jun", homeTeam: "TR", awayTeam: "CR" },
  // Groep K
  { id: "K1", round: "group", group: "K", matchNumber: 1, date: "16 jun", homeTeam: "HR", awayTeam: "CH" },
  { id: "K2", round: "group", group: "K", matchNumber: 2, date: "16 jun", homeTeam: "CD", awayTeam: "VE" },
  { id: "K3", round: "group", group: "K", matchNumber: 3, date: "21 jun", homeTeam: "HR", awayTeam: "VE" },
  { id: "K4", round: "group", group: "K", matchNumber: 4, date: "21 jun", homeTeam: "CD", awayTeam: "CH" },
  { id: "K5", round: "group", group: "K", matchNumber: 5, date: "25 jun", homeTeam: "HR", awayTeam: "CD" },
  { id: "K6", round: "group", group: "K", matchNumber: 6, date: "25 jun", homeTeam: "CH", awayTeam: "VE" },
  // Groep L
  { id: "L1", round: "group", group: "L", matchNumber: 1, date: "16 jun", homeTeam: "DK", awayTeam: "UA" },
  { id: "L2", round: "group", group: "L", matchNumber: 2, date: "17 jun", homeTeam: "IQ", awayTeam: "ID" },
  { id: "L3", round: "group", group: "L", matchNumber: 3, date: "21 jun", homeTeam: "DK", awayTeam: "ID" },
  { id: "L4", round: "group", group: "L", matchNumber: 4, date: "22 jun", homeTeam: "IQ", awayTeam: "UA" },
  { id: "L5", round: "group", group: "L", matchNumber: 5, date: "26 jun", homeTeam: "DK", awayTeam: "IQ" },
  { id: "L6", round: "group", group: "L", matchNumber: 6, date: "26 jun", homeTeam: "UA", awayTeam: "ID" },
];

// Knockout fases (32→16→8→4→2→Final)
export const KNOCKOUT_ROUNDS = [
  {
    round: "r32",
    label: "Ronde van 32",
    date: "29 jun – 2 jul",
    matches: 16,
    slots: [
      { id: "R32-1", label: "1A vs beste 3e" },
      { id: "R32-2", label: "1B vs beste 3e" },
      { id: "R32-3", label: "1C vs 2L" },
      { id: "R32-4", label: "1D vs 2K" },
      { id: "R32-5", label: "1E vs 2J" },
      { id: "R32-6", label: "1F vs 2I" },
      { id: "R32-7", label: "1G vs 2H" },
      { id: "R32-8", label: "1H vs 2G" },
      { id: "R32-9", label: "1I vs 2F" },
      { id: "R32-10", label: "1J vs 2E" },
      { id: "R32-11", label: "1K vs 2D" },
      { id: "R32-12", label: "1L vs 2C" },
      { id: "R32-13", label: "2A vs beste 3e" },
      { id: "R32-14", label: "2B vs beste 3e" },
      { id: "R32-15", label: "beste 3e vs beste 3e" },
      { id: "R32-16", label: "beste 3e vs beste 3e" },
    ],
  },
  {
    round: "r16",
    label: "Achtste finale",
    date: "4 – 8 jul",
    matches: 8,
    slots: Array.from({ length: 8 }, (_, i) => ({
      id: `R16-${i + 1}`,
      label: `Wedstrijd ${i + 1}`,
    })),
  },
  {
    round: "qf",
    label: "Kwartfinale",
    date: "11 – 12 jul",
    matches: 4,
    slots: Array.from({ length: 4 }, (_, i) => ({
      id: `QF-${i + 1}`,
      label: `Wedstrijd ${i + 1}`,
    })),
  },
  {
    round: "sf",
    label: "Halve finale",
    date: "15 – 16 jul",
    matches: 2,
    slots: [
      { id: "SF-1", label: "Halve finale 1" },
      { id: "SF-2", label: "Halve finale 2" },
    ],
  },
  {
    round: "3rd",
    label: "Troostfinale",
    date: "18 jul",
    matches: 1,
    slots: [{ id: "3RD", label: "3e plaats" }],
  },
  {
    round: "final",
    label: "FINALE",
    date: "19 jul",
    matches: 1,
    slots: [{ id: "FINAL", label: "FINALE" }],
  },
];

export const TOURNAMENT_YEAR = "2026";
export const TOURNAMENT_NAME = "Wereldkampioenschap Voetbal";
export const HOST_COUNTRIES = "VS · Mexico · Canada";
