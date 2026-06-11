/* ------------------------------------------------------------------
   Invitation builder — configuration
   Palettes, typefaces, scenes, and the default invitation document.
------------------------------------------------------------------ */

export const THEMES = [
  {
    id: "midnight",
    name: "Midnight Gold",
    sceneBg: "#0a0908",
    card: { bg: "#f4ece0", text: "#2a2018", accent: "#c9a063", paper: "#e9ddc9", seal: "#8a1f2b" },
  },
  {
    id: "blush",
    name: "Blush Rosé",
    sceneBg: "#1a1012",
    card: { bg: "#fbeae6", text: "#6e3f3f", accent: "#c98b8b", paper: "#f1d9d2", seal: "#b06a6a" },
  },
  {
    id: "sage",
    name: "Sage Garden",
    sceneBg: "#11140e",
    card: { bg: "#eef0e6", text: "#3c4435", accent: "#8a9a6b", paper: "#dde0cf", seal: "#6b7a4d" },
  },
  {
    id: "noir",
    name: "Noir & Pearl",
    sceneBg: "#060505",
    card: { bg: "#15130f", text: "#f4ece0", accent: "#d8b88a", paper: "#2a2520", seal: "#d8b88a" },
  },
  {
    id: "bordeaux",
    name: "Bordeaux",
    sceneBg: "#160a0c",
    card: { bg: "#f3e7e4", text: "#5a1f29", accent: "#8a1f2b", paper: "#e6cfc9", seal: "#5a1f29" },
  },
];

export const FONTS = [
  { id: "cormorant", name: "Cormorant", css: "'Cormorant Garamond', serif", sample: "Aa" },
  { id: "playfair", name: "Playfair", css: "'Playfair Display', serif", sample: "Aa" },
  { id: "marcellus", name: "Marcellus", css: "'Marcellus', serif", sample: "Aa" },
  { id: "pinyon", name: "Pinyon Script", css: "'Pinyon Script', cursive", sample: "Aa" },
];

export const SCENES = [
  {
    id: "envelope",
    name: "The Envelope",
    desc: "A wax-sealed envelope that unfolds to reveal your card.",
  },
  {
    id: "rings",
    name: "The Vows",
    desc: "Interlocking gold rings and a turning diamond.",
  },
  {
    id: "arch",
    name: "The Venue",
    desc: "A floral arch your guests drift through.",
  },
];

export const DEFAULT_INVITATION = {
  partnerA: "Aria",
  partnerB: "Theodore",
  dateText: "the twelfth of september",
  yearText: "two thousand twenty-six",
  time: "Half past four in the afternoon",
  venueName: "Villa Sola Cabiati",
  venueCity: "Lake Como, Italy",
  message:
    "Together with their families, request the honour of your presence as they marry.",
  rsvpBy: "Kindly respond by the first of July",
  theme: "midnight",
  font: "cormorant",
  scene: "envelope",
  guests: [
    { id: 1, name: "Eleanor Vance", email: "eleanor@example.com", rsvp: "yes" },
    { id: 2, name: "Julian Reyes", email: "julian@example.com", rsvp: "pending" },
    { id: 3, name: "Sofia Marchetti", email: "sofia@example.com", rsvp: "no" },
  ],
};

export const getTheme = (id) => THEMES.find((t) => t.id === id) || THEMES[0];
export const getFont = (id) => FONTS.find((f) => f.id === id) || FONTS[0];
export const getScene = (id) => SCENES.find((s) => s.id === id) || SCENES[0];
