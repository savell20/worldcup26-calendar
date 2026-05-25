// FIFA World Cup 2026 — June 11 – July 19, 2026
// Hosts: USA, Canada, Mexico • 48 teams • 12 groups of 4
//
// ⚠️ Edit this file to correct any team, date, time, or venue.
// All match times are local to the host venue unless noted.

export const TOURNAMENT = {
  name: "FIFA World Cup 2026",
  startDate: "2026-06-11",
  endDate: "2026-07-19",
  hosts: ["United States", "Canada", "Mexico"],
};

export const VENUES = {
  AZT: { name: "Estadio Azteca", city: "Mexico City", country: "MEX" },
  GDL: { name: "Estadio Akron", city: "Guadalajara", country: "MEX" },
  MTY: { name: "Estadio BBVA", city: "Monterrey", country: "MEX" },
  TOR: { name: "BMO Field", city: "Toronto", country: "CAN" },
  VAN: { name: "BC Place", city: "Vancouver", country: "CAN" },
  ATL: { name: "Mercedes-Benz Stadium", city: "Atlanta", country: "USA" },
  BOS: { name: "Gillette Stadium", city: "Boston", country: "USA" },
  DAL: { name: "AT&T Stadium", city: "Dallas", country: "USA" },
  HOU: { name: "NRG Stadium", city: "Houston", country: "USA" },
  KAN: { name: "Arrowhead Stadium", city: "Kansas City", country: "USA" },
  LAX: { name: "SoFi Stadium", city: "Los Angeles", country: "USA" },
  MIA: { name: "Hard Rock Stadium", city: "Miami", country: "USA" },
  NYC: { name: "MetLife Stadium", city: "New York / New Jersey", country: "USA" },
  PHI: { name: "Lincoln Financial Field", city: "Philadelphia", country: "USA" },
  SFO: { name: "Levi's Stadium", city: "San Francisco Bay Area", country: "USA" },
  SEA: { name: "Lumen Field", city: "Seattle", country: "USA" },
};

// 12 groups (A–L). Edit team names as the official draw / qualification confirms.
export const GROUPS = {
  A: ["Mexico", "Poland", "Ecuador", "Morocco"],
  B: ["Canada", "Belgium", "Senegal", "South Korea"],
  C: ["United States", "Wales", "Tunisia", "Saudi Arabia"],
  D: ["Argentina", "Iran", "Australia", "Cape Verde"],
  E: ["France", "Norway", "Japan", "Panama"],
  F: ["Brazil", "Switzerland", "Egypt", "New Zealand"],
  G: ["England", "Croatia", "Ivory Coast", "Uzbekistan"],
  H: ["Spain", "Serbia", "Qatar", "Jordan"],
  I: ["Germany", "Portugal", "Algeria", "Curaçao"],
  J: ["Netherlands", "Colombia", "Ghana", "Haiti"],
  K: ["Italy", "Denmark", "Nigeria", "Uruguay"],
  L: ["Belgium-pending", "Austria", "Cameroon", "Paraguay"],
};

// Helper to make a group-stage match
const m = (id, date, time, venue, group, home, away) => ({
  id, date, time, venue, stage: "Group " + group, group, home, away,
});

// Group stage — 72 matches across June 11 – June 27, 2026.
// Times are approximate slot patterns; verify against FIFA's official schedule.
export const GROUP_MATCHES = [
  // Matchday 1
  m(1,  "2026-06-11", "20:00", "AZT", "A", "Mexico", "Poland"),
  m(2,  "2026-06-12", "13:00", "TOR", "B", "Canada", "Belgium"),
  m(3,  "2026-06-12", "16:00", "LAX", "C", "United States", "Wales"),
  m(4,  "2026-06-12", "20:00", "NYC", "D", "Argentina", "Iran"),
  m(5,  "2026-06-13", "13:00", "PHI", "E", "France", "Norway"),
  m(6,  "2026-06-13", "16:00", "MIA", "F", "Brazil", "Switzerland"),
  m(7,  "2026-06-13", "20:00", "DAL", "G", "England", "Croatia"),
  m(8,  "2026-06-14", "13:00", "BOS", "H", "Spain", "Serbia"),
  m(9,  "2026-06-14", "16:00", "ATL", "I", "Germany", "Portugal"),
  m(10, "2026-06-14", "20:00", "HOU", "J", "Netherlands", "Colombia"),
  m(11, "2026-06-15", "16:00", "SFO", "K", "Italy", "Denmark"),
  m(12, "2026-06-15", "20:00", "SEA", "L", "Belgium-pending", "Austria"),

  m(13, "2026-06-15", "13:00", "GDL", "A", "Ecuador", "Morocco"),
  m(14, "2026-06-16", "13:00", "VAN", "B", "Senegal", "South Korea"),
  m(15, "2026-06-16", "16:00", "KAN", "C", "Tunisia", "Saudi Arabia"),
  m(16, "2026-06-16", "20:00", "MTY", "D", "Australia", "Cape Verde"),
  m(17, "2026-06-17", "13:00", "PHI", "E", "Japan", "Panama"),
  m(18, "2026-06-17", "16:00", "MIA", "F", "Egypt", "New Zealand"),
  m(19, "2026-06-17", "20:00", "DAL", "G", "Ivory Coast", "Uzbekistan"),
  m(20, "2026-06-18", "13:00", "BOS", "H", "Qatar", "Jordan"),
  m(21, "2026-06-18", "16:00", "ATL", "I", "Algeria", "Curaçao"),
  m(22, "2026-06-18", "20:00", "HOU", "J", "Ghana", "Haiti"),
  m(23, "2026-06-19", "16:00", "SFO", "K", "Nigeria", "Uruguay"),
  m(24, "2026-06-19", "20:00", "SEA", "L", "Cameroon", "Paraguay"),

  // Matchday 2
  m(25, "2026-06-19", "13:00", "AZT", "A", "Mexico", "Ecuador"),
  m(26, "2026-06-20", "13:00", "TOR", "B", "Canada", "Senegal"),
  m(27, "2026-06-20", "16:00", "LAX", "C", "United States", "Tunisia"),
  m(28, "2026-06-20", "20:00", "NYC", "D", "Argentina", "Australia"),
  m(29, "2026-06-21", "13:00", "PHI", "E", "France", "Japan"),
  m(30, "2026-06-21", "16:00", "MIA", "F", "Brazil", "Egypt"),
  m(31, "2026-06-21", "20:00", "DAL", "G", "England", "Ivory Coast"),
  m(32, "2026-06-22", "13:00", "BOS", "H", "Spain", "Qatar"),
  m(33, "2026-06-22", "16:00", "ATL", "I", "Germany", "Algeria"),
  m(34, "2026-06-22", "20:00", "HOU", "J", "Netherlands", "Ghana"),
  m(35, "2026-06-23", "16:00", "SFO", "K", "Italy", "Nigeria"),
  m(36, "2026-06-23", "20:00", "SEA", "L", "Belgium-pending", "Cameroon"),

  m(37, "2026-06-23", "13:00", "GDL", "A", "Poland", "Morocco"),
  m(38, "2026-06-24", "13:00", "VAN", "B", "Belgium", "South Korea"),
  m(39, "2026-06-24", "16:00", "KAN", "C", "Wales", "Saudi Arabia"),
  m(40, "2026-06-24", "20:00", "MTY", "D", "Iran", "Cape Verde"),
  m(41, "2026-06-25", "13:00", "PHI", "E", "Norway", "Panama"),
  m(42, "2026-06-25", "16:00", "MIA", "F", "Switzerland", "New Zealand"),
  m(43, "2026-06-25", "20:00", "DAL", "G", "Croatia", "Uzbekistan"),
  m(44, "2026-06-26", "13:00", "BOS", "H", "Serbia", "Jordan"),
  m(45, "2026-06-26", "16:00", "ATL", "I", "Portugal", "Curaçao"),
  m(46, "2026-06-26", "20:00", "HOU", "J", "Colombia", "Haiti"),
  m(47, "2026-06-27", "16:00", "SFO", "K", "Denmark", "Uruguay"),
  m(48, "2026-06-27", "20:00", "SEA", "L", "Austria", "Paraguay"),

  // Matchday 3 (simultaneous final group games)
  m(49, "2026-06-27", "16:00", "AZT", "A", "Mexico", "Morocco"),
  m(50, "2026-06-27", "16:00", "GDL", "A", "Poland", "Ecuador"),
  m(51, "2026-06-28", "16:00", "TOR", "B", "Canada", "South Korea"),
  m(52, "2026-06-28", "16:00", "VAN", "B", "Belgium", "Senegal"),
  m(53, "2026-06-28", "20:00", "LAX", "C", "United States", "Saudi Arabia"),
  m(54, "2026-06-28", "20:00", "KAN", "C", "Wales", "Tunisia"),
  m(55, "2026-06-29", "16:00", "NYC", "D", "Argentina", "Cape Verde"),
  m(56, "2026-06-29", "16:00", "MTY", "D", "Iran", "Australia"),
  m(57, "2026-06-29", "20:00", "PHI", "E", "France", "Panama"),
  m(58, "2026-06-29", "20:00", "BOS", "E", "Norway", "Japan"),
  m(59, "2026-06-30", "16:00", "MIA", "F", "Brazil", "New Zealand"),
  m(60, "2026-06-30", "16:00", "ATL", "F", "Switzerland", "Egypt"),
  m(61, "2026-06-30", "20:00", "DAL", "G", "England", "Uzbekistan"),
  m(62, "2026-06-30", "20:00", "HOU", "G", "Croatia", "Ivory Coast"),
  m(63, "2026-07-01", "16:00", "SFO", "H", "Spain", "Jordan"),
  m(64, "2026-07-01", "16:00", "SEA", "H", "Serbia", "Qatar"),
  m(65, "2026-07-01", "20:00", "ATL", "I", "Germany", "Curaçao"),
  m(66, "2026-07-01", "20:00", "MIA", "I", "Portugal", "Algeria"),
  m(67, "2026-07-02", "16:00", "HOU", "J", "Netherlands", "Haiti"),
  m(68, "2026-07-02", "16:00", "DAL", "J", "Colombia", "Ghana"),
  m(69, "2026-07-02", "20:00", "SFO", "K", "Italy", "Uruguay"),
  m(70, "2026-07-02", "20:00", "NYC", "K", "Denmark", "Nigeria"),
  m(71, "2026-07-03", "20:00", "SEA", "L", "Belgium-pending", "Paraguay"),
  m(72, "2026-07-03", "20:00", "LAX", "L", "Austria", "Cameroon"),
];

// Knockout placeholders — fill in after group stage concludes.
const k = (id, date, time, venue, stage, label) => ({
  id, date, time, venue, stage, label, home: "TBD", away: "TBD",
});

export const KNOCKOUT_MATCHES = [
  // Round of 32 (July 4 – 7)
  k(73, "2026-07-04", "13:00", "PHI", "Round of 32", "1A vs 3rd-place X"),
  k(74, "2026-07-04", "16:00", "LAX", "Round of 32", "1B vs 3rd-place X"),
  k(75, "2026-07-04", "20:00", "ATL", "Round of 32", "1C vs 3rd-place X"),
  k(76, "2026-07-05", "13:00", "MIA", "Round of 32", "1D vs 3rd-place X"),
  k(77, "2026-07-05", "16:00", "DAL", "Round of 32", "1E vs 3rd-place X"),
  k(78, "2026-07-05", "20:00", "HOU", "Round of 32", "1F vs 3rd-place X"),
  k(79, "2026-07-06", "13:00", "NYC", "Round of 32", "1G vs 3rd-place X"),
  k(80, "2026-07-06", "16:00", "BOS", "Round of 32", "1H vs 3rd-place X"),
  k(81, "2026-07-06", "20:00", "SFO", "Round of 32", "1I vs 3rd-place X"),
  k(82, "2026-07-07", "13:00", "SEA", "Round of 32", "1J vs 3rd-place X"),
  k(83, "2026-07-07", "16:00", "KAN", "Round of 32", "1K vs 3rd-place X"),
  k(84, "2026-07-07", "20:00", "AZT", "Round of 32", "1L vs 3rd-place X"),
  k(85, "2026-07-04", "12:00", "TOR", "Round of 32", "2A vs 2B"),
  k(86, "2026-07-05", "12:00", "VAN", "Round of 32", "2C vs 2D"),
  k(87, "2026-07-06", "12:00", "GDL", "Round of 32", "2E vs 2F"),
  k(88, "2026-07-07", "12:00", "MTY", "Round of 32", "2G vs 2H"),

  // Round of 16 (July 11 – 14)
  k(89,  "2026-07-11", "13:00", "PHI", "Round of 16", "Winner R32-1"),
  k(90,  "2026-07-11", "16:00", "DAL", "Round of 16", "Winner R32-2"),
  k(91,  "2026-07-11", "20:00", "NYC", "Round of 16", "Winner R32-3"),
  k(92,  "2026-07-12", "13:00", "MIA", "Round of 16", "Winner R32-4"),
  k(93,  "2026-07-12", "16:00", "LAX", "Round of 16", "Winner R32-5"),
  k(94,  "2026-07-12", "20:00", "ATL", "Round of 16", "Winner R32-6"),
  k(95,  "2026-07-13", "16:00", "HOU", "Round of 16", "Winner R32-7"),
  k(96,  "2026-07-14", "16:00", "AZT", "Round of 16", "Winner R32-8"),

  // Quarter-finals (July 15 – 16)
  k(97, "2026-07-15", "13:00", "BOS", "Quarter-final", "QF1"),
  k(98, "2026-07-15", "16:00", "LAX", "Quarter-final", "QF2"),
  k(99, "2026-07-16", "13:00", "KAN", "Quarter-final", "QF3"),
  k(100,"2026-07-16", "16:00", "MIA", "Quarter-final", "QF4"),

  // Semi-finals (July 18 – 19)
  k(101,"2026-07-18", "15:00", "DAL", "Semi-final", "SF1"),
  k(102,"2026-07-19", "15:00", "ATL", "Semi-final", "SF2"),

  // Third place + Final
  k(103,"2026-07-22", "15:00", "MIA", "Third place", "Loser SF1 vs Loser SF2"),
  k(104,"2026-07-26", "15:00", "NYC", "Final", "Winner SF1 vs Winner SF2"),
];

export const ALL_MATCHES = [...GROUP_MATCHES, ...KNOCKOUT_MATCHES];

export function teamsList() {
  const set = new Set();
  Object.values(GROUPS).forEach((g) => g.forEach((t) => set.add(t)));
  return Array.from(set).sort();
}
