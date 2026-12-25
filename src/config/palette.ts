/**
 * Literal copies of the palette in src/css/tokens.css, only for places that
 * cannot read CSS variables: map styles, canvas/WebGL, SVG or HTML strings,
 * and `${color}22` alpha concatenation. Everything else uses var(--color-*).
 */
export const palette = {
  ink: "#141A24",
  boardDark: "#141A24",
  boardDarkRaised: "#222B39",
  highlight: "#FFC629",
  onHighlight: "#141A24",
  accent: "#1B47A8",
  accentDark: "#9DBBFF",
  white: "#FFFFFF",
  surfaceAlt: "#E4E8ED",
  border: "#C0C7D1",
  textMuted: "#5B6575",
  success: "#17713F",
  warning: "#B45309",
  emergency: "#C4161C",
} as const;
