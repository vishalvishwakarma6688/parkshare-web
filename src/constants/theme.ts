/**
 * Bespoke "Urban Slate & Forest Spruce" design palette shared with admin-web.
 * Mirrors CSS variables in src/styles/tokens.css — zero generic neon/AI gradients.
 */
export const THEME = {
  brand: {
    primary: '#14532D',
    hover: '#166534',
    soft: '#ECFDF3',
    border: '#BBF7D0',
    teal: '#0F766E',
  },
  rail: {
    bg: '#111514',
    surface: '#1A201E',
    hover: '#222A27',
    border: '#2A3330',
    text: '#E8ECEA',
    muted: '#8B9691',
  },
  light: {
    canvas: '#F5F4F0',
    surface: '#FFFFFF',
    subtle: '#FAF9F6',
    muted: '#EFECE6',
    border: '#E5E3DC',
    borderStrong: '#D2CFC6',
    ink: '#141615',
    inkSecondary: '#4B524E',
    inkMuted: '#78807B',
  },
  dark: {
    canvas: '#0E1211',
    surface: '#141918',
    subtle: '#19201E',
    muted: '#202826',
    border: '#26302D',
    borderStrong: '#34413D',
    ink: '#E8ECEA',
    inkSecondary: '#B5BEB9',
    inkMuted: '#7F8A84',
  },
  semantic: {
    success: '#15803D',
    warning: '#B45309',
    danger: '#B91C1C',
    info: '#1D4ED8',
  },
  fonts: {
    sans: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
    mono: "'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace",
  },
} as const;
