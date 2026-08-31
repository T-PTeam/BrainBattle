export const theme = {
  colors: {
    bg: '#05050a',
    bgElevated: '#0d0d18',
    card: '#12121f',
    cardSoft: '#161625',
    border: 'rgba(140, 110, 255, 0.22)',
    text: '#f2f2ff',
    textMuted: '#9b97b8',
    textSoft: '#c6c1e4',
    neon: '#8b5cf6',
    neonBright: '#a78bfa',
    neonDeep: '#6d28d9',
    cyan: '#22d3ee',
    green: '#34d399',
    orange: '#fb923c',
    red: '#f87171',
    gold: '#fbbf24',
    pink: '#f472b6',
  },
  radii: {
    sm: '10px',
    md: '16px',
    lg: '22px',
    xl: '28px',
    full: '999px',
  },
  shadows: {
    neon: '0 0 24px rgba(139, 92, 246, 0.45)',
    soft: '0 12px 40px rgba(0, 0, 0, 0.45)',
  },
  fonts: {
    display: "'Orbitron', sans-serif",
    body: "'Manrope', sans-serif",
  },
} as const;

export type AppTheme = typeof theme;
