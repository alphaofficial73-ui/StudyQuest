/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        // Press Start 2P — chunky NES titles (sparing use)
        title: ['var(--font-press-start)', 'monospace'],
        // Pixelify Sans — readable pixel body
        pixel: ['var(--font-pixelify)', 'sans-serif'],
        // VT323 — terminal/stats display
        mono: ['var(--font-vt323)', 'ui-monospace', 'monospace'],
      },
      colors: {
        // Bright RPG/dungeon palette
        // PARCHMENT — cozy warm backgrounds
        parchment: {
          50:  'oklch(0.985 0.012 80)',
          100: 'oklch(0.97 0.025 80)',   // Default page bg
          200: 'oklch(0.94 0.035 80)',
          300: 'oklch(0.88 0.045 75)',
          400: 'oklch(0.78 0.055 70)',
        },
        // INK — dark text & borders (warm brown, not pure black)
        ink: {
          900: 'oklch(0.18 0.025 60)',    // Primary text
          800: 'oklch(0.25 0.030 60)',
          700: 'oklch(0.35 0.035 60)',    // Borders
          600: 'oklch(0.45 0.030 60)',
          500: 'oklch(0.55 0.025 60)',
          400: 'oklch(0.66 0.020 60)',    // Muted text
          300: 'oklch(0.76 0.018 60)',
          200: 'oklch(0.85 0.015 60)',
        },
        // RPG ACCENT COLORS — saturated pixel-game vibes
        sky:    { DEFAULT: 'oklch(0.72 0.18 230)', deep: 'oklch(0.55 0.20 230)', light: 'oklch(0.88 0.10 230)' },
        leaf:   { DEFAULT: 'oklch(0.70 0.18 145)', deep: 'oklch(0.52 0.20 145)', light: 'oklch(0.88 0.10 145)' },
        rose:   { DEFAULT: 'oklch(0.68 0.20 25)',  deep: 'oklch(0.52 0.22 25)',  light: 'oklch(0.90 0.08 25)' },
        gold:   { DEFAULT: 'oklch(0.82 0.18 85)',  deep: 'oklch(0.65 0.20 85)',  light: 'oklch(0.94 0.10 85)' },
        violet: { DEFAULT: 'oklch(0.68 0.20 295)', deep: 'oklch(0.50 0.22 295)', light: 'oklch(0.90 0.08 295)' },
        coral:  { DEFAULT: 'oklch(0.72 0.18 40)',  deep: 'oklch(0.55 0.20 40)',  light: 'oklch(0.92 0.08 40)' },
      },
      borderRadius: {
        // Pixel art = sharp corners or chunky 4-6px
        none: '0',
        pixel: '0',
        chunky: '4px',
      },
      boxShadow: {
        // Pixel RPG chunky drop-shadow (no blur)
        'pixel-sm':  '2px 2px 0 0 oklch(0.18 0.025 60)',
        'pixel':     '4px 4px 0 0 oklch(0.18 0.025 60)',
        'pixel-lg':  '6px 6px 0 0 oklch(0.18 0.025 60)',
        'pixel-inset': 'inset 0 -3px 0 0 rgba(0,0,0,0.12)',
        'pixel-press': '1px 1px 0 0 oklch(0.18 0.025 60)',
      },
      keyframes: {
        'pixel-float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-3px)' },
        },
        'pixel-blink': {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
        'pixel-bounce-in': {
          '0%':   { transform: 'scale(0.3)', opacity: '0' },
          '60%':  { transform: 'scale(1.1)', opacity: '1' },
          '100%': { transform: 'scale(1)' },
        },
        'pixel-shake': {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-2px)' },
          '75%': { transform: 'translateX(2px)' },
        },
        'pixel-shimmer': {
          '0%': { backgroundPosition: '0% 0%' },
          '100%': { backgroundPosition: '100% 0%' },
        },
      },
      animation: {
        'pixel-float':     'pixel-float 2.4s steps(8) infinite',
        'pixel-blink':     'pixel-blink 1s steps(2) infinite',
        'pixel-bounce-in': 'pixel-bounce-in 0.4s steps(4)',
        'pixel-shake':     'pixel-shake 0.3s steps(4)',
        'pixel-shimmer':   'pixel-shimmer 2s linear infinite',
      },
      backgroundImage: {
        'parchment-grid': "linear-gradient(oklch(0.78 0.055 70 / 0.3) 1px, transparent 1px), linear-gradient(90deg, oklch(0.78 0.055 70 / 0.3) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
}
