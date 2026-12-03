// Single source of truth for the app's color theme.
// Change values here — they drive both Tailwind utility classes
// (via CSS variables set on :root in main.tsx) and chart colors
// in components that need raw hex (recharts fill/stroke props).
export const theme = {
  brand: '#6C5CE7',
  brandForeground: '#FFFFFF',
  brandSoft: '#E7E4FB',
  navBg: '#0D0D10',
  surfaceDark: '#101113',
  surfaceMuted: '#F4F4F6',
  chip: '#F1EFFE',
  heading: '#17171B',
  bodyMuted: '#8A8A93',
  success: '#10B981',
  danger: '#F87171',
} as const

export type ThemeKey = keyof typeof theme

// kebab-case CSS variable name for each token, e.g. brandSoft -> --brand-soft
export function cssVarName(key: ThemeKey): string {
  return `--${key.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()}`
}

export function applyTheme(root: HTMLElement = document.documentElement) {
  for (const key of Object.keys(theme) as ThemeKey[]) {
    root.style.setProperty(cssVarName(key), theme[key])
  }
}
