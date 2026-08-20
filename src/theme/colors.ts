/**
 * LeafWise design tokens.
 * Colors picked to match the reference UI: fresh mint/teal greens,
 * soft off-white/mint backgrounds, deep forest text, warm accent tags.
 */
export const colors = {
  // Brand
  primary: "#2FBF8F", // main teal-green (buttons, active tab, links)
  primaryDark: "#1E9E73",
  primaryDarker: "#0F6B4D",
  gradientStart: "#22B573",
  gradientEnd: "#8CE28C",

  // Text
  textPrimary: "#28da8d", // near-black forest for headings
  textSecondary: "#5B6F68", // muted gray-green for subtext
  textTertiary: "#94A39D",
  textInverse: "#FFFFFF",
  linkGreen: "#1E8A63",

  // Surfaces
  background: "#F1F6F3", // app background, soft mint-gray
  surface: "#FFFFFF", // cards
  surfaceMuted: "#EAF3EF",
  surfaceSunken: "#E4EEE9",
  border: "#E3ECE7",
  divider: "#ECF2EF",

  // Accents
  accentOrange: "#F4A73D",
  accentOrangeBg: "#FDEFD9",
  accentRed: "#E8593F",
  accentBlue: "#4FA6E8",
  accentBlueBg: "#E7F3FC",
  accentYellow: "#F6C445",
  accentPurple: "#9B7BE0",

  // Status
  success: "#2FBF8F",
  warning: "#F4A73D",
  danger: "#E8593F",
  healthy: "#2FBF8F",

  // Utility
  overlay: "rgba(9, 26, 19, 0.55)",
  overlayLight: "rgba(9, 26, 19, 0.25)",
  shadow: "#0B2318",
  white: "#FFFFFF",
  black: "#000000",
  disabled: "#C7D3CD",
};

export const gradients = {
  header: [colors.gradientStart, colors.gradientEnd] as const,
  button: [colors.primary, "#57CE9E"] as const,
  card: ["#DFF6E6", "#F3FBEE"] as const,
  finder: ["#EAF57A", "#B6E48A"] as const,
};

export type ColorKey = keyof typeof colors;
