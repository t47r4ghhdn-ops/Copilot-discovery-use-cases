/** @type {import('tailwindcss').Config} */
const scale = (name) =>
  Object.fromEntries([50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map((s) => [s, `rgb(var(--${name}-${s}) / <alpha-value>)`]));
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      // Uni Systems palette. Values live in src/index.css as CSS variables (dark theme on screen, light theme for print).
      colors: {
        charcoal: scale('charcoal'),
        brand: scale('brand'),
        page: token('page'),
        surface: token('surface'),
        field: token('field'),
        ink: '#16131d',
      },
      fontFamily: {
        sans: ['"Segoe UI Variable"', '"Segoe UI"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(0,0,0,0.25), 0 8px 24px rgba(0,0,0,0.18)',
      },
    },
  },
  plugins: [],
}
