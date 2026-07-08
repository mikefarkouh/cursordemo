export const GAME = {
  round: "Second Round – East",
  venue: "Chaifetz Arena – St. Louis, MO",
  network: "TNT",
  home: {
    name: "Dayton",
    abbrev: "DAY",
    seed: 12,
    letter: "D",
    score: 87,
    color: "var(--dayton-red)",
    colorDark: "var(--dayton-red-dark)",
  },
  away: {
    name: "Saint Louis",
    abbrev: "SLU",
    seed: 12,
    letter: "S",
    score: 72,
    color: "var(--slu-blue)",
    colorDark: "var(--slu-blue-dark)",
  },
  period: "2ND",
  clock: "10:25",
};

export const TEAM_STATS = [
  { label: "Field Goals", home: "12/23", homeSub: "(52.1%)", away: "9/14", awaySub: "(57.7%)" },
  { label: "3-Pointers", home: "2/10", homeSub: "(20%)", away: "1/1", awaySub: "(100%)" },
  { label: "Free Throws", home: "2/5", homeSub: "(40%)", away: "9/11", awaySub: "(81.8%)" },
  { label: "Rebounds", home: "18", homeSub: "(6 OFF)", away: "15", awaySub: "(4 OFF)" },
];

export const TICKER = [
  { status: "watching", period: "TNT", team1: "DUKE", score1: "", team2: "N'WESTERN", score2: "", live: true },
  { status: "2ND – 4:25", period: "TNT", team1: "UCONN", score1: "68", team2: "TEXAS", score2: "70", live: true },
  { status: "HALFTIME", period: "truTV", team1: "GONZAGA", score1: "41", team2: "BAYLOR", score2: "38", live: false },
];
